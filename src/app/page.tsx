'use client'
import { useState, useEffect } from 'react'
import { DndContext, closestCenter, DragEndEvent, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy, arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import SortableItem from '@/components/SortableItem'
import AddItemModal from '@/components/AddItemModal'

interface BoardItem {
    id: string
    type: 'image' | 'color' | 'text'
    content: string
    label?: string
    size: 'small' | 'medium' | 'large'
}

export default function MoodBoard() {
    const [items, setItems] = useState<BoardItem[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('moodboard')
            return saved ? JSON.parse(saved) : []
        }
        return []
    })
    const [showModal, setShowModal] = useState(false)
    const [boardName, setBoardName] = useState('My Mood Board')
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    )

    useEffect(() => { localStorage.setItem('moodboard', JSON.stringify(items)) }, [items])

    const addItem = (item: Omit<BoardItem, 'id'>) => {
        setItems(prev => [...prev, { ...item, id: Date.now().toString() }])
        setShowModal(false)
    }

    const removeItem = (id: string) => {
        setItems(prev => prev.filter(i => i.id !== id))
    }

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event
        if (over && active.id !== over.id) {
            setItems(prev => {
                const oldIdx = prev.findIndex(i => i.id === active.id)
                const newIdx = prev.findIndex(i => i.id === over.id)
                return arrayMove(prev, oldIdx, newIdx)
            })
        }
    }

    return (
        <div className="min-h-screen bg-stone-100">
            <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
                <input
                    value={boardName}
                    onChange={e => setBoardName(e.target.value)}
                    aria-label="Board name"
                    className="text-xl font-bold bg-transparent border-none outline-none"
                />
                <div className="flex gap-3">
                    <span className="text-sm text-stone-400 self-center">{items.length} items</span>
                    <button onClick={() => setShowModal(true)}
                        className="bg-stone-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-stone-800">
                        + Add
                    </button>
                </div>
            </header>

            <main className="max-w-6xl mx-auto p-6">
                {items.length === 0 ? (
                    <div className="text-center py-20 text-stone-400">
                        <p className="text-lg">Your mood board is empty</p>
                        <p className="text-sm mt-2">Add images, colors and text to get started</p>
                    </div>
                ) : (
                    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                        <SortableContext items={items.map(i => i.id)} strategy={rectSortingStrategy}>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                                {items.map(item => (
                                    <SortableItem key={item.id} item={item} onRemove={removeItem} />
                                ))}
                            </div>
                        </SortableContext>
                    </DndContext>
                )}
            </main>

            {showModal && <AddItemModal onAdd={addItem} onClose={() => setShowModal(false)} />}
        </div>
    )
}

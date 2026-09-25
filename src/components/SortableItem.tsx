'use client'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface BoardItem { id: string; type: 'image' | 'color' | 'text'; content: string; label?: string; size: 'small' | 'medium' | 'large' }

export default function SortableItem({ item, onRemove }: { item: BoardItem; onRemove: (id: string) => void }) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id })
    const style = { transform: CSS.Transform.toString(transform), transition }

    const sizeClass = item.size === 'large' ? 'col-span-2 row-span-2' : item.size === 'medium' ? 'col-span-2' : ''

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}
            className={`relative group rounded-xl overflow-hidden cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${sizeClass}`}>
            {item.type === 'image' && (
                <img src={item.content} alt={item.label || ''} className="w-full h-full object-cover" />
            )}
            {item.type === 'color' && (
                <div className="w-full h-full flex items-center justify-center" style={{ background: item.content }}>
                    <span className="text-white text-sm font-mono opacity-80">{item.content}</span>
                </div>
            )}
            {item.type === 'text' && (
                <div className="w-full h-full bg-white border border-stone-200 flex items-center justify-center p-4">
                    <p className="text-stone-700 text-center font-medium">{item.content}</p>
                </div>
            )}
            {item.label && item.type === 'image' && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <span className="text-white text-sm">{item.label}</span>
                </div>
            )}
            <button onClick={(e) => { e.stopPropagation(); onRemove(item.id); }}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Remove item"
                className="absolute top-2 right-2 bg-black/50 text-white w-6 h-6 rounded-full text-xs opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity">
                ×
            </button>
        </div>
    )
}


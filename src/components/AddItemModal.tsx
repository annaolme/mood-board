'use client'
import { useState } from 'react'

interface Props {
    onAdd: (item: { type: 'image' | 'color' | 'text'; content: string; label?: string; size: 'small' | 'medium' | 'large' }) => void
    onClose: () => void
}

export default function AddItemModal({ onAdd, onClose }: Props) {
    const [type, setType] = useState<'image' | 'color' | 'text'>('image')
    const [content, setContent] = useState('')
    const [label, setLabel] = useState('')
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('small')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!content) return
        onAdd({ type, content, label: label || undefined, size })
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
            <form onClick={e => e.stopPropagation()} onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
                <h2 className="text-lg font-bold mb-4">Add to Board</h2>
                <div className="flex gap-2 mb-4">
                    {(['image', 'color', 'text'] as const).map(t => (
                        <button key={t} type="button" onClick={() => setType(t)}
                            className={`px-4 py-1.5 rounded-full text-sm border ${type === t ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-300'}`}>
                            {t}
                        </button>
                    ))}
                </div>
                {type === 'image' && <input placeholder="Image URL" value={content} onChange={e => setContent(e.target.value)} className="w-full border rounded-lg p-2 mb-3 text-sm" />}
                {type === 'color' && <input type="color" value={content || '#000000'} onChange={e => setContent(e.target.value)} className="w-full h-12 mb-3 rounded-lg cursor-pointer" />}
                {type === 'text' && <textarea placeholder="Your text..." value={content} onChange={e => setContent(e.target.value)} rows={3} className="w-full border rounded-lg p-2 mb-3 text-sm" />}
                <input placeholder="Label (optional)" value={label} onChange={e => setLabel(e.target.value)} className="w-full border rounded-lg p-2 mb-3 text-sm" />
                <div className="flex gap-2 mb-4">
                    {(['small', 'medium', 'large'] as const).map(s => (
                        <button key={s} type="button" onClick={() => setSize(s)}
                            className={`px-3 py-1 rounded text-xs border ${size === s ? 'bg-stone-200 border-stone-400' : 'border-stone-200'}`}>
                            {s}
                        </button>
                    ))}
                </div>
                <div className="flex gap-2">
                    <button type="button" onClick={onClose} className="flex-1 border border-stone-300 rounded-lg py-2 text-sm">Cancel</button>
                    <button type="submit" className="flex-1 bg-stone-900 text-white rounded-lg py-2 text-sm">Add</button>
                </div>
            </form>
        </div>
    )
}

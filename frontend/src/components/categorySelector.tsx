import { useEffect, useRef, useState } from 'react'
import type { Category } from '../types'
import { CategoryService } from '../services/categoryService'

interface Props {
    noteId: number
    allCategories: Category[]
    selectedCategories: Category[]
    onAdd: (noteId: number, categoryId: number) => void
    onCategoryCreated: () => void
}

export default function CategorySelector({
                                             noteId,
                                             allCategories,
                                             selectedCategories,
                                             onAdd,
                                             onCategoryCreated,
                                         }: Props) {
    const [open, setOpen] = useState(false)
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    const selectedIds = selectedCategories.map(c => c.id)

    const filtered = allCategories.filter(
        c =>
            !selectedIds.includes(c.id) &&
            c.name.toLowerCase().includes(search.toLowerCase())
    )

    /* ===== click outside ===== */
    useEffect(() => {
        if (!open) return

        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
                setSearch('')
            }
        }

        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [open])

    const handleCreate = async () => {
        if (!search.trim()) return

        try {
            setLoading(true)

            const category = await CategoryService.create(search.trim())

            onCategoryCreated()
            onAdd(noteId, category.id)

            setOpen(false)
            setSearch('')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen(o => !o)}
                className="px-2 py-0.5 text-xs rounded-md border border-dashed
                           text-slate-500 hover:text-indigo-600
                           hover:border-indigo-400"
            >
                +
            </button>

            {open && (
                <div className="absolute z-20 mt-2 w-52 rounded-lg bg-white
                                border shadow-lg p-2">
                    <input
                        autoFocus
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search or create..."
                        className="w-full px-2 py-1 text-xs border rounded
                                   focus:ring-1 focus:ring-indigo-500"
                    />

                    <div className="mt-2 max-h-40 overflow-y-auto space-y-1">
                        {filtered.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => {
                                    onAdd(noteId, cat.id)
                                    setOpen(false)
                                    setSearch('')
                                }}
                                className="w-full text-left px-2 py-1 text-xs
                                           rounded hover:bg-indigo-50"
                            >
                                {cat.name}
                            </button>
                        ))}

                        {filtered.length === 0 && search && (
                            <button
                                disabled={loading}
                                onClick={handleCreate}
                                className="w-full text-left px-2 py-1 text-xs
                                           rounded bg-indigo-50 text-indigo-700
                                           hover:bg-indigo-100"
                            >
                                ➕ Create “{search}”
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

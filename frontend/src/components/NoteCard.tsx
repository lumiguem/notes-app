import React, { useMemo } from 'react'
import type { Note, Category } from '../types'
import {
    EditIcon,
    TrashIcon,
    ArchiveIcon,
    UnarchiveIcon,
} from './Icons'
import CategoryBadge from './CategoryBadge'
import CategorySelector from "./categorySelector.tsx";

interface NoteCardProps {
    note: Note
    categories: Category[]
    onEdit: (note: Note) => void
    onDelete: (id: number) => void
    onArchive: (id: number) => void
    onAddCategory: (noteId: number, categoryId: number) => void
    onRemoveCategory: (noteId: number, categoryId: number) => void
    onCategoryCreated: () => void
}

const NoteCard: React.FC<NoteCardProps> = ({
                                               note,
                                               categories,
                                               onEdit,
                                               onDelete,
                                               onArchive,
                                               onAddCategory,
                                               onRemoveCategory,
                                               onCategoryCreated,
                                           }) => {
    const isArchived = !!note.archived

    const noteCategories = useMemo<Category[]>(() => {
        return Array.isArray(note.categories) ? note.categories : []
    }, [note.categories])

    const dateStr = note.updatedAt
        ? new Date(note.updatedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        })
        : ''

    return (
        <div className="relative group bg-white rounded-2xl border border-slate-200
                        p-5 shadow-sm hover:shadow-md transition flex flex-col">

            {/* HEADER */}
            <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-slate-800 text-base line-clamp-2">
                    {note.title || 'Untitled Note'}
                </h3>

                {dateStr && (
                    <span className="text-xs text-slate-400 font-medium">
                        {dateStr}
                    </span>
                )}
            </div>

            {/* CONTENT */}
            <p className="text-slate-600 text-sm mb-4 flex-1 line-clamp-4">
                {note.content}
            </p>

            {/* CATEGORIES */}
            <div className="mb-4">
                {/* LABEL */}
                <div className="mb-1 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                    Categories
                </div>

                {/* BADGES + SELECTOR */}
                <div className="flex flex-wrap items-center gap-1">
                    {noteCategories.map(cat => (
                        <CategoryBadge
                            key={cat.id}
                            category={cat}
                            onRemove={(categoryId) =>
                                onRemoveCategory(Number(note.id), categoryId)
                            }
                        />
                    ))}

                    <CategorySelector
                        noteId={Number(note.id)}
                        allCategories={categories}
                        selectedCategories={noteCategories}
                        onAdd={onAddCategory}
                        onCategoryCreated={onCategoryCreated}
                    />
                </div>
            </div>


            {/* ACTIONS */}
            <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                <IconButton
                    onClick={() => onArchive(Number(note.id))}
                    title={isArchived ? 'Unarchive' : 'Archive'}
                >
                    {isArchived ? (
                        <UnarchiveIcon className="w-4 h-4" />
                    ) : (
                        <ArchiveIcon className="w-4 h-4" />
                    )}
                </IconButton>

                <IconButton onClick={() => onEdit(note)} title="Edit">
                    <EditIcon className="w-4 h-4" />
                </IconButton>

                <IconButton
                    onClick={() => onDelete(Number(note.id))}
                    title="Delete"
                    danger
                >
                    <TrashIcon className="w-4 h-4" />
                </IconButton>
            </div>
        </div>
    )
}

export default NoteCard

function IconButton({
                        children,
                        onClick,
                        title,
                        danger,
                    }: {
    children: React.ReactNode
    onClick: () => void
    title: string
    danger?: boolean
}) {
    return (
        <button
            onClick={onClick}
            title={title}
            className={`p-2 rounded-lg transition ${
                danger
                    ? 'text-slate-400 hover:text-red-600 hover:bg-red-50'
                    : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
            }`}
        >
            {children}
        </button>
    )
}

import React from 'react'
import type { Category } from '../types'

interface CategoryBadgeProps {
    category: Category
    onRemove?: (categoryId: number) => void
}

const CATEGORY_COLORS = [
    'bg-indigo-100 text-indigo-700 border-indigo-200',
    'bg-emerald-100 text-emerald-700 border-emerald-200',
    'bg-amber-100 text-amber-700 border-amber-200',
    'bg-sky-100 text-sky-700 border-sky-200',
    'bg-rose-100 text-rose-700 border-rose-200',
    'bg-violet-100 text-violet-700 border-violet-200',
]

const CategoryBadge: React.FC<CategoryBadgeProps> = ({
                                                         category,
                                                         onRemove,
                                                     }) => {
    const colorClass =
        CATEGORY_COLORS[category.id % CATEGORY_COLORS.length]

    return (
        <span
            className={`
                group inline-flex items-center gap-1
                px-2.5 py-1
                rounded-full
                text-[10px] font-semibold uppercase tracking-wide
                border
                ${colorClass}
            `}
        >
            {category.name}

            {onRemove && (
                <button
                    onClick={() => onRemove(category.id)}
                    className="hidden group-hover:inline-block ml-1 text-xs opacity-70 hover:opacity-100"
                    title="Remove category"
                >
                    ✕
                </button>
            )}
        </span>
    )
}

export default CategoryBadge

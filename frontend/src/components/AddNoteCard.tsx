import { PlusIcon } from './Icons'

interface AddNoteCardProps {
    onClick: () => void
}

export default function AddNoteCard({ onClick }: AddNoteCardProps) {
    return (
        <button
            onClick={onClick}
            className="
        flex flex-col items-center justify-center
        bg-white rounded-2xl border-2 border-dashed border-slate-300
        p-5 min-h-[220px]
        text-slate-400 hover:text-indigo-600
        hover:border-indigo-400 hover:bg-indigo-50
        transition
      "
        >
            <PlusIcon className="w-8 h-8 mb-2" />
            <span className="text-sm font-medium">Add new note</span>
        </button>
    )
}

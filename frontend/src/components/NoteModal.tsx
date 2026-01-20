import React, { useEffect, useState } from 'react'
import type { Note } from '../types'

interface NoteModalProps {
    note?: Note
    onClose: () => void
    onSave: (title: string, content: string) => void
}

const NoteModal: React.FC<NoteModalProps> = ({ note, onClose, onSave }) => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')

    useEffect(() => {
        setTitle(note?.title || '')
        setContent(note?.content || '')
    }, [note])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim() && !content.trim()) return
        onSave(title, content)
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">

                {/* HEADER */}
                <div className="px-6 py-4 border-b flex justify-between items-center bg-slate-50">
                    <h2 className="text-xl font-semibold text-slate-800">
                        {note ? 'Edit Note' : 'Create New Note'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-200 transition-colors"
                    >
                        ✕
                    </button>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
                    <div className="p-6 space-y-4 overflow-y-auto">

                        {/* TITLE */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Title
                            </label>
                            <input
                                autoFocus
                                type="text"
                                className="w-full px-4 py-2 border border-slate-200 rounded-xl
                                           focus:ring-2 focus:ring-indigo-500 outline-none
                                           text-lg font-medium"
                                placeholder="Note title..."
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                            />
                        </div>

                        {/* CONTENT */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Content
                            </label>
                            <textarea
                                className="w-full px-4 py-2 border border-slate-200 rounded-xl
                                           focus:ring-2 focus:ring-indigo-500 outline-none
                                           min-h-[200px] resize-none"
                                placeholder="Start writing..."
                                value={content}
                                onChange={e => setContent(e.target.value)}
                            />
                        </div>

                    </div>

                    {/* FOOTER */}
                    <div className="px-6 py-4 border-t bg-slate-50 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-slate-600 font-medium
                                       hover:bg-slate-200 rounded-xl transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-indigo-600 text-white font-semibold
                                       rounded-xl hover:bg-indigo-700 shadow-lg
                                       transition-all active:scale-95"
                        >
                            Save Note
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default NoteModal

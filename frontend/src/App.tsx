import { useEffect, useMemo, useState } from 'react'
import type { Note, ViewMode, NoteFilters, Category } from './types'
import { NoteService } from './services/noteService'
import { CategoryService } from './services/categoryService'
import { getToken, logout } from './services/authService'
import { ArchiveIcon, SearchIcon, LogoutIcon } from './components/Icons'
import NoteCard from './components/NoteCard'
import NoteModal from './components/NoteModal'
import ConfirmModal from './components/ConfirmModal'
import AddNoteCard from './components/AddNoteCard'
import CategoryFilter from './components/CategoryFilter'
import Login from './components/Login'

export default function App() {
    // =========================
    // AUTH
    // =========================
    const [token, setToken] = useState<string | null>(null)

    useEffect(() => {
        const storedToken = getToken()
        if (storedToken) setToken(storedToken)
    }, [])

    // =========================
    // DATA STATES
    // =========================
    const [allNotes, setAllNotes] = useState<Note[]>([])
    const [categories, setCategories] = useState<Category[]>([])

    // =========================
    // UI STATES
    // =========================
    const [view, setView] = useState<ViewMode>('active')
    const [filters, setFilters] = useState<NoteFilters>({
        search: '',
        categoryIds: [],
    })
    const [editingNote, setEditingNote] = useState<Note | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [noteToDelete, setNoteToDelete] = useState<Note | null>(null)
    const [, setLoading] = useState(false)

    // =========================
    // LOAD DATA
    // =========================
    useEffect(() => {
        if (!token) return

        const loadData = async () => {
            setLoading(true)
            try {
                const [active, archived, cats] = await Promise.all([
                    NoteService.getNotes('active', { search: '', categoryIds: [] }),
                    NoteService.getNotes('archived', { search: '', categoryIds: [] }),
                    CategoryService.getAll(),
                ])

                setAllNotes([...active, ...archived])
                setCategories(cats)
            } finally {
                setLoading(false)
            }
        }

        loadData()
    }, [token])

    // =========================
    // HELPERS
    // =========================
    const reloadNotes = async () => {
        if (!token) return
        const active = await NoteService.getNotes('active', { search: '', categoryIds: [] })
        const archived = await NoteService.getNotes('archived', { search: '', categoryIds: [] })
        setAllNotes([...active, ...archived])
    }

    const reloadCategories = async () => {
        const cats = await CategoryService.getAll()
        setCategories(cats)
    }

    // =========================
    // FILTERED NOTES
    // =========================
    const notes = useMemo(() => {
        return allNotes
            .filter(n => (view === 'active' ? !n.archived : n.archived))
            .filter(n => {
                if (filters.search) {
                    const s = filters.search.toLowerCase()
                    if (
                        !n.title.toLowerCase().includes(s) &&
                        !n.content.toLowerCase().includes(s)
                    ) return false
                }

                if (filters.categoryIds.length > 0) {
                    return n.categories?.some(c =>
                        filters.categoryIds.includes(c.id)
                    )
                }

                return true
            })
    }, [allNotes, view, filters])

    const activeCount = allNotes.filter(n => !n.archived).length
    const archivedCount = allNotes.filter(n => n.archived).length

    // =========================
    // ACTIONS
    // =========================
    const handleLogout = () => {
        logout()
        setToken(null)
        setAllNotes([])
        setCategories([])
    }

    // =========================
    // CRUD HANDLERS
    // =========================
    const handleSaveNote = async (title: string, content: string) => {
        if (editingNote) {
            await NoteService.updateNote(Number(editingNote.id), {
                title,
                content,
                categoryIds: [],
            })
        } else {
            await NoteService.createNote(title, content, [])
        }

        setIsModalOpen(false)
        setEditingNote(null)
        reloadNotes()
    }

    const handleArchive = async (id: number) => {
        await NoteService.toggleArchive(id)
        reloadNotes()
    }

    const handleAddCategory = async (noteId: number, categoryId: number) => {
        await NoteService.addCategory(noteId, categoryId)
        reloadNotes()
    }

    const handleRemoveCategory = async (noteId: number, categoryId: number) => {
        await NoteService.removeCategory(noteId, categoryId)
        reloadNotes()
    }

    const confirmDelete = async () => {
        if (!noteToDelete) return
        await NoteService.deleteNote(Number(noteToDelete.id))
        setNoteToDelete(null)
        reloadNotes()
    }

    // =========================
    // RENDER
    // =========================
    if (!token) {
        return <Login onSuccess={setToken} />
    }

    return (
        <div className="w-screen h-screen flex bg-slate-100">
            {/* SIDEBAR */}
            <aside className="w-72 bg-slate-900 text-slate-200 flex flex-col">
                <div className="px-6 py-5 border-b border-slate-800">
                    <h1 className="text-lg font-extrabold text-white">Notes App</h1>
                    <p className="text-xs text-slate-400">Notes Management</p>
                </div>

                <nav className="flex-1 p-3 space-y-1">
                    <SidebarButton active={view === 'active'} onClick={() => setView('active')}>
                        My Notes
                        <span className="ml-2 bg-indigo-600 px-2 py-0.5 rounded-full text-xs">
                            {activeCount}
                        </span>
                    </SidebarButton>

                    <SidebarButton active={view === 'archived'} onClick={() => setView('archived')}>
                        <ArchiveIcon className="w-4 h-4" />
                        Archived
                        <span className="ml-2 bg-indigo-600 px-2 py-0.5 rounded-full text-xs">
                            {archivedCount}
                        </span>
                    </SidebarButton>
                </nav>
            </aside>

            {/* MAIN */}
            <main className="flex-1 flex flex-col">
                <header className="bg-white border-b px-8 py-4 flex items-center justify-between gap-6">
                    <div className="w-full max-w-md">
                        <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 h-10">
                            <SearchIcon className="w-5 h-5 text-slate-400" />
                            <input
                                className="flex-1 bg-transparent outline-none text-sm"
                                placeholder="Search notes..."
                                value={filters.search}
                                onChange={e =>
                                    setFilters(p => ({ ...p, search: e.target.value }))
                                }
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <CategoryFilter
                            categories={categories}
                            selected={filters.categoryIds}
                            onChange={ids =>
                                setFilters(p => ({ ...p, categoryIds: ids }))
                            }
                        />

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 h-10 px-4 rounded-lg
                                       text-sm text-slate-600 hover:bg-slate-100"
                        >
                            <LogoutIcon className="w-5 h-5" />
                            Logout
                        </button>
                    </div>
                </header>

                <section className="flex-1 p-8 overflow-y-auto">
                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {view === 'active' && (
                            <AddNoteCard onClick={() => setIsModalOpen(true)} />
                        )}

                        {notes.map(note => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                categories={categories}
                                onEdit={() => {
                                    setEditingNote(note)
                                    setIsModalOpen(true)
                                }}
                                onDelete={() => setNoteToDelete(note)}
                                onArchive={handleArchive}
                                onAddCategory={handleAddCategory}
                                onRemoveCategory={handleRemoveCategory}
                                onCategoryCreated={reloadCategories} // 🔥 FIX
                            />
                        ))}
                    </div>
                </section>
            </main>

            {isModalOpen && (
                <NoteModal
                    note={editingNote || undefined}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveNote}
                />
            )}

            {noteToDelete && (
                <ConfirmModal
                    message={`Delete "${noteToDelete.title}"?`}
                    onConfirm={confirmDelete}
                    onCancel={() => setNoteToDelete(null)}
                />
            )}
        </div>
    )
}

function SidebarButton({
                           active,
                           children,
                           onClick,
                       }: {
    active?: boolean
    children: React.ReactNode
    onClick: () => void
}) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
            ${active ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
        >
            {children}
        </button>
    )
}

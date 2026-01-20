import type { Note, NoteFilters } from '../types'
import { getToken, logout } from './authService'

const API_URL = 'http://localhost:8080/api/notes'

async function authFetch(
    input: RequestInfo,
    init: RequestInit = {}
) {
    const token = getToken()

    if (!token) {
        logout()
        throw new Error('Sesión expirada')
    }

    const res = await fetch(input, {
        ...init,
        headers: {
            'Content-Type': 'application/json',
            ...(init.headers || {}),
            Authorization: `Bearer ${token}`,
        },
    })

    if (res.status === 401) {
        logout()
        throw new Error('Sesión expirada')
    }

    return res
}

export const NoteService = {
    /* =========================
       GET NOTES
       ========================= */
    async getNotes(
        view: 'active' | 'archived',
        filters: NoteFilters
    ): Promise<Note[]> {
        const endpoint =
            view === 'active'
                ? `${API_URL}/active`
                : `${API_URL}/archived`

        const res = await authFetch(endpoint)
        let notes: Note[] = await res.json()

        // 🔍 SEARCH FILTER
        if (filters.search) {
            const s = filters.search.toLowerCase()
            notes = notes.filter(
                n =>
                    n.title.toLowerCase().includes(s) ||
                    n.content.toLowerCase().includes(s)
            )
        }

        // 🔖 CATEGORY FILTER
        if (filters.categoryIds.length > 0) {
            notes = notes.filter(note =>
                note.categories?.some(cat =>
                    filters.categoryIds.includes(cat.id)
                )
            )
        }

        return notes
    },

    /* =========================
       CREATE NOTE
       ========================= */
    async createNote(
        title: string,
        content: string,
        categoryIds: number[]
    ) {
        await authFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({ title, content, categoryIds }),
        })
    },

    /* =========================
       UPDATE NOTE
       ========================= */
    async updateNote(
        id: number,
        data: { title: string; content: string; categoryIds: number[] }
    ) {
        await authFetch(`${API_URL}/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        })
    },

    /* =========================
       ARCHIVE / UNARCHIVE
       ========================= */
    async toggleArchive(id: number) {
        await authFetch(`${API_URL}/${id}/archive`, {
            method: 'PUT',
        })
    },

    /* =========================
       ADD CATEGORY
       ========================= */
    async addCategory(noteId: number, categoryId: number) {
        await authFetch(`${API_URL}/${noteId}/categories/${categoryId}`, {
            method: 'PUT',
        })
    },

    /* =========================
       REMOVE CATEGORY
       ========================= */
    async removeCategory(noteId: number, categoryId: number) {
        await authFetch(`${API_URL}/${noteId}/categories/${categoryId}`, {
            method: 'DELETE',
        })
    },

    /* =========================
       DELETE NOTE
       ========================= */
    async deleteNote(id: number) {
        await authFetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        })
    },
}

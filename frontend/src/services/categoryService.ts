import type { Category } from '../types'
import { getToken, logout } from './authService'

const API_URL = 'http://localhost:8080/api/categories'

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

export const CategoryService = {
    async getAll(): Promise<Category[]> {
        const res = await authFetch(API_URL)
        return res.json()
    },

    async create(name: string): Promise<Category> {
        const res = await authFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({ name }),
        })
        return res.json()
    },
}

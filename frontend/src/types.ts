
export interface Category {
    id: number;
    name: string;
    color: string;
}

export interface Note {
    id: string
    title: string
    content: string
    archived: boolean
    updatedAt?: string
    categories?: Category[];   // 👈 OPCIONAL
}


export type ViewMode = 'active' | 'archived';

export interface NoteFilters {
    search: string;
    categoryIds: number[];
}

export interface AuthRequest {
    username: string;
    password: string;
}

export interface AuthResponse {
    token: string;
}


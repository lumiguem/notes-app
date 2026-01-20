import type { AuthRequest, AuthResponse } from "../types";

const API_URL = "http://localhost:8080/auth";
const TOKEN_KEY = "jwtToken";

export async function login(request: AuthRequest): Promise<AuthResponse> {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    });

    if (!res.ok) {
        const error = await res.text();
        throw new Error(error);
    }

    return res.json();
}

export function saveToken(token: string) {
    sessionStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
    return sessionStorage.getItem(TOKEN_KEY);
}

export function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
}

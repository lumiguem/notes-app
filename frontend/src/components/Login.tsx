import { useState } from "react";
import { login, saveToken } from "../services/authService";
import type { AuthRequest } from "../types";

interface Props {
    onSuccess: (token: string) => void;
}

export default function Login({ onSuccess }: Props) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const request: AuthRequest = { username, password };

        try {
            const res = await login(request);
            saveToken(res.token);
            onSuccess(res.token);
        } catch (err: any) {
            setError(err.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-6">
                    <div className="mx-auto mb-3 h-12 w-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-xl font-bold">
                        📝
                    </div>
                    <h1 className="text-2xl font-semibold text-slate-800">
                        Welcome
                    </h1>
                    <p className="text-sm text-slate-500">
                        Log in to access your notes
                    </p>
                </div>

                {error && (
                    <div className="mb-4 rounded-lg bg-red-50 text-red-600 text-sm px-4 py-2">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            User
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-indigo-600 text-white py-2 font-medium hover:bg-indigo-700 disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Log in    "}
                    </button>
                </form>
            </div>
        </div>
    );
}

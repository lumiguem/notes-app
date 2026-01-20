import { useEffect, useRef, useState } from "react";
import type { Category } from "../types";

interface Props {
    categories: Category[];
    selected: number[];
    onChange: (ids: number[]) => void;
}

export default function CategoryFilter({
                                           categories,
                                           selected,
                                           onChange,
                                       }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // close when click outside
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const toggle = (id: number) => {
        if (selected.includes(id)) {
            onChange(selected.filter(c => c !== id));
        } else {
            onChange([...selected, id]);
        }
    };

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm hover:bg-slate-100"
            >
                🏷️ Categories
                {selected.length > 0 && (
                    <span className="text-xs bg-slate-200 px-2 rounded">
            {selected.length}
          </span>
                )}
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-60 bg-white border rounded-xl shadow-lg p-2 z-50">
                    <p className="text-xs text-slate-500 px-2 py-1">
                        Filter by category
                    </p>

                    <div className="max-h-60 overflow-y-auto">
                        {categories.map(cat => (
                            <label
                                key={cat.id}
                                className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-100 cursor-pointer text-sm"
                            >
                                <input
                                    type="checkbox"
                                    checked={selected.includes(cat.id)}
                                    onChange={() => toggle(cat.id)}
                                />
                                {cat.name}
                            </label>
                        ))}
                    </div>

                    {selected.length > 0 && (
                        <button
                            onClick={() => onChange([])}
                            className="w-full text-xs text-red-500 mt-2 hover:underline"
                        >
                            Clear filter
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

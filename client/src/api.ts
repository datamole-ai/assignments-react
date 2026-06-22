import { Item } from "../../shared/types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });
    if (!res.ok) throw new Error(`${options?.method ?? "GET"} ${path}: ${res.statusText}`);
    if (res.status === 204) return undefined as T;
    return res.json();
};

export const api = {
    getItems: () => request<Item[]>("/items"),

    createItem: (label: string) =>
        request<Item>("/items", {
            method: "POST",
            body: JSON.stringify({ label, isDone: false }),
        }),

    updateItem: (id: number, updates: Partial<Pick<Item, "label" | "isDone">>) =>
        request<Item>(`/items/${id}`, {
            method: "PATCH",
            body: JSON.stringify(updates),
        }),

    markDone: (id: number) =>
        request<Item>(`/items/${id}/done`, { method: "PATCH" }),

    deleteItem: (id: number) =>
        request<void>(`/items/${id}`, { method: "DELETE" }),
};

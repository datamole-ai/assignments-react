import { useCallback, useEffect, useMemo, useState } from "react";
import { API_BASE_URL } from "../constants";

export type Item = {
    id: number;
    isDone: boolean;
    label: string;
    createdAt: number;
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

export const isItem = (value: unknown): value is Item =>
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.isDone === "boolean" &&
    typeof value.label === "string" &&
    typeof value.createdAt === "number";

/** "todo" items first, then by creation date, newest first (F7). */
export const sortItems = (items: Item[]): Item[] =>
    [...items].sort((a, b) => {
        if (a.isDone !== b.isDone) {
            return a.isDone ? 1 : -1;
        }

        return b.createdAt - a.createdAt;
    });

export const useListItems = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [items, setItems] = useState<Item[]>([]);

    useEffect(() => {
        const controller = new AbortController();

        const fetchItems = async () => {
            try {
                setError("");
                setIsLoading(true);
                const res = await fetch(`${API_BASE_URL}/items`, { signal: controller.signal });
                if (!res.ok) {
                    throw new Error(`GET /items failed with ${res.status}`);
                }
                const data: unknown = await res.json();
                if (!Array.isArray(data) || !data.every(isItem)) {
                    throw new Error("GET /items returned unexpected data");
                }

                setItems(data);
            } catch {
                // An aborted request (unmount, or StrictMode's double effect) is not an error.
                if (!controller.signal.aborted) {
                    setError("An error occurred while loading items.");
                }
            } finally {
                // Don't let a stale, aborted request flip the loading flag of the request that replaced it.
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        void fetchItems();

        return () => controller.abort();
    }, []);

    // Pessimistic: the item is added once the server responds, so it has its real `id` and `createdAt`.
    const addItem = useCallback(async (label: string) => {
        try {
            setError("");
            const res = await fetch(`${API_BASE_URL}/items`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ label, isDone: false }),
            });
            if (!res.ok) {
                throw new Error(`POST /items failed with ${res.status}`);
            }
            const created: unknown = await res.json();
            if (!isItem(created)) {
                throw new Error("POST /items returned unexpected data");
            }

            setItems((prev) => [...prev, created]);
        } catch {
            setError("An error occurred while adding the item.");
        }
    }, []);

    // Optimistic: the change is shown right away. On success the item is replaced with the server's copy,
    // on failure only that item is restored to what it was before (other items may have changed meanwhile).
    // `previous` is the item as the caller rendered it, used as the rollback snapshot.
    const updateItem = useCallback(async (previous: Item, changes: Partial<Omit<Item, "id">>, errorMessage: string) => {
        const { id } = previous;
        setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...changes } : item)));

        try {
            setError("");
            const res = await fetch(`${API_BASE_URL}/items/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(changes),
            });
            if (!res.ok) {
                throw new Error(`PATCH /items/${id} failed with ${res.status}`);
            }
            const updated: unknown = await res.json();
            if (!isItem(updated)) {
                throw new Error(`PATCH /items/${id} returned unexpected data`);
            }

            setItems((prev) => prev.map((item) => (item.id === id ? updated : item)));
        } catch {
            setItems((prev) => prev.map((item) => (item.id === id ? previous : item)));
            setError(errorMessage);
        }
    }, []);

    const editItemLabel = useCallback(
        (item: Item, label: string) => updateItem(item, { label }, "An error occurred while saving the item."),
        [updateItem]
    );

    const toggleItemDone = useCallback(
        (item: Item, isDone: boolean) => updateItem(item, { isDone }, "An error occurred while updating the item."),
        [updateItem]
    );

    // Pessimistic: the row stays until the server confirms. A 404 means the item is already gone on the server,
    // so it's removed locally as well (this also makes a quick double click harmless).
    const deleteItem = useCallback(async (id: number) => {
        try {
            setError("");
            const res = await fetch(`${API_BASE_URL}/items/${id}`, { method: "DELETE" });
            if (!res.ok && res.status !== 404) {
                throw new Error(`DELETE /items/${id} failed with ${res.status}`);
            }

            setItems((prev) => prev.filter((item) => item.id !== id));
        } catch {
            setError("An error occurred while deleting the item.");
        }
    }, []);

    // State stays in insertion order; sorting is derived so every update (incl. optimistic ones and rollbacks)
    // comes out in F7 order without each `setItems` having to remember to sort.
    const sortedItems = useMemo(() => sortItems(items), [items]);

    return { isLoading, error, items: sortedItems, addItem, editItemLabel, toggleItemDone, deleteItem };
};

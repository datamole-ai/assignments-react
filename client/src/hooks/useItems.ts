import { useCallback, useEffect, useState } from "react";
import { Item } from "../../../shared/types";
import { api } from "../api";

export const useItems = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchItems = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await api.getItems();
            setItems(data);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to fetch items");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchItems();
    }, [fetchItems]);

    return { items, setItems, isLoading, error, refetch: fetchItems };
};

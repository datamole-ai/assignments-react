import { useEffect, useState } from "react";
import { API_BASE_URL } from "../constants";

type Item = {
    id: number;
    isDone: boolean;
    label: string;
    createdAt: Date;
}

// TODO: This should have an AbortController as cleanup function.
export const useListItems = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [items, setItems] = useState<Item[]>([]);

    const fetchItems = async () => {
        try {
            setError('');
            setIsLoading(true);
            const res = await fetch(`${API_BASE_URL}/items`);
            // Disgusting typecast
            const data = await res.json() as Item[];


            setItems(data)
        } catch (error: unknown) {
            setError('An error occurred while loading items.');
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchItems()
    }, [])

    return { isLoading, error, items }
}
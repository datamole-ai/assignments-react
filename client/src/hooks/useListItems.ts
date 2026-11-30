import { useEffect, useState } from "react";
import { API_BASE_URL } from "../constants";

type Item = {
    id: number;
    isDone: boolean;
    label: string;
    createdAt: number;
};

// TODO: This should have an AbortController as cleanup function.
export const useListItems = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [items, setItems] = useState<Item[]>([]);

    const fetchItems = async () => {
        try {
            setError("");
            setIsLoading(true);
            const res = await fetch(`${API_BASE_URL}/items`);
            // Disgusting typecast
            const data = (await res.json()) as Item[];
            const sortedData = [...data].sort((a, b) => {
                if (a.isDone !== b.isDone) {
                    return a.isDone ? 1 : -1;
                }

                return b.createdAt - a.createdAt;
            });

            setItems(sortedData);
        } catch (error: unknown) {
            setError("An error occurred while loading items.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    return { isLoading, error, items };
};

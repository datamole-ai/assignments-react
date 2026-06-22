import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useItems } from "./useItems";
import { api } from "../api";
import { Item } from "../../../shared/types";

vi.mock("../api", () => ({
    api: {
        getItems: vi.fn(),
    },
}));

const mockGetItems = vi.mocked(api.getItems);

const items: Item[] = [
    { id: 1, label: "First", isDone: false, createdAt: 100 },
    { id: 2, label: "Second", isDone: true, createdAt: 200, finishedAt: 300 },
];

beforeEach(() => {
    mockGetItems.mockReset();
});

describe("useItems", () => {
    it("fetches items on mount", async () => {
        mockGetItems.mockResolvedValue(items);

        const { result } = renderHook(() => useItems());

        expect(result.current.isLoading).toBe(true);

        await waitFor(() => expect(result.current.isLoading).toBe(false));

        expect(result.current.items).toEqual(items);
        expect(result.current.error).toBeNull();
    });

    it("sets error on fetch failure", async () => {
        mockGetItems.mockRejectedValue(new Error("Network error"));

        const { result } = renderHook(() => useItems());

        await waitFor(() => expect(result.current.isLoading).toBe(false));

        expect(result.current.items).toEqual([]);
        expect(result.current.error).toBe("Network error");
    });

    it("refetch re-fetches items", async () => {
        mockGetItems.mockResolvedValue(items);

        const { result } = renderHook(() => useItems());

        await waitFor(() => expect(result.current.isLoading).toBe(false));

        const updatedItems = [...items, { id: 3, label: "Third", isDone: false, createdAt: 400 }];
        mockGetItems.mockResolvedValue(updatedItems);

        await result.current.refetch();

        await waitFor(() => expect(result.current.items).toEqual(updatedItems));
    });
});

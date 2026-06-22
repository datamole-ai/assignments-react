import { describe, it, expect, vi, beforeEach } from "vitest";
import { api } from "./api";

const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

const jsonResponse = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json" },
    });

beforeEach(() => {
    mockFetch.mockReset();
});

describe("api", () => {
    describe("getItems", () => {
        it("fetches items from /items", async () => {
            const items = [{ id: 1, label: "Test", isDone: false, createdAt: 1 }];
            mockFetch.mockResolvedValue(jsonResponse(items));

            const result = await api.getItems();

            expect(result).toEqual(items);
            expect(mockFetch).toHaveBeenCalledWith(
                "http://localhost:3000/items",
                expect.objectContaining({ headers: { "Content-Type": "application/json" } })
            );
        });

        it("throws on non-ok response", async () => {
            mockFetch.mockResolvedValue(new Response(null, { status: 500, statusText: "Internal Server Error" }));

            await expect(api.getItems()).rejects.toThrow("GET /items: Internal Server Error");
        });
    });

    describe("createItem", () => {
        it("sends POST with label and isDone: false", async () => {
            const item = { id: 2, label: "New", isDone: false, createdAt: 2 };
            mockFetch.mockResolvedValue(jsonResponse(item, 201));

            const result = await api.createItem("New");

            expect(result).toEqual(item);
            expect(mockFetch).toHaveBeenCalledWith(
                "http://localhost:3000/items",
                expect.objectContaining({
                    method: "POST",
                    body: JSON.stringify({ label: "New", isDone: false }),
                })
            );
        });
    });

    describe("updateItem", () => {
        it("sends PATCH with partial updates", async () => {
            const item = { id: 1, label: "Updated", isDone: false, createdAt: 1 };
            mockFetch.mockResolvedValue(jsonResponse(item));

            const result = await api.updateItem(1, { label: "Updated" });

            expect(result).toEqual(item);
            expect(mockFetch).toHaveBeenCalledWith(
                "http://localhost:3000/items/1",
                expect.objectContaining({
                    method: "PATCH",
                    body: JSON.stringify({ label: "Updated" }),
                })
            );
        });
    });

    describe("markDone", () => {
        it("sends PATCH to /items/:id/done", async () => {
            const item = { id: 1, label: "Test", isDone: true, createdAt: 1, finishedAt: 100 };
            mockFetch.mockResolvedValue(jsonResponse(item));

            const result = await api.markDone(1);

            expect(result).toEqual(item);
            expect(mockFetch).toHaveBeenCalledWith(
                "http://localhost:3000/items/1/done",
                expect.objectContaining({ method: "PATCH" })
            );
        });
    });

    describe("deleteItem", () => {
        it("sends DELETE to /items/:id", async () => {
            mockFetch.mockResolvedValue(new Response(null, { status: 204 }));

            const result = await api.deleteItem(1);

            expect(result).toBeUndefined();
            expect(mockFetch).toHaveBeenCalledWith(
                "http://localhost:3000/items/1",
                expect.objectContaining({ method: "DELETE" })
            );
        });
    });
});

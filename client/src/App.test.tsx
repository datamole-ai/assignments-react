import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { App } from "./App";
import { api } from "./api";
import { Item } from "../../shared/types";

vi.mock("./api", () => ({
    api: {
        getItems: vi.fn(),
        createItem: vi.fn(),
        updateItem: vi.fn(),
        markDone: vi.fn(),
        deleteItem: vi.fn(),
    },
}));

const mockApi = vi.mocked(api);

const items: Item[] = [
    { id: 1, label: "Older todo", isDone: false, createdAt: 100 },
    { id: 2, label: "Newer todo", isDone: false, createdAt: 200 },
    { id: 3, label: "Done item", isDone: true, createdAt: 150, finishedAt: 300 },
];

beforeEach(() => {
    vi.resetAllMocks();
    mockApi.getItems.mockResolvedValue(items);
});

describe("App", () => {
    it("renders items after loading", async () => {
        render(<App />);

        expect(screen.getByText("Loading...")).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.getByText("Older todo")).toBeInTheDocument();
            expect(screen.getByText("Newer todo")).toBeInTheDocument();
            expect(screen.getByText("Done item")).toBeInTheDocument();
        });
    });

    it("shows error when fetch fails", async () => {
        mockApi.getItems.mockRejectedValue(new Error("Server down"));

        render(<App />);

        await waitFor(() => {
            expect(screen.getByText("Error: Server down")).toBeInTheDocument();
        });
    });

    it("sorts items: todo first, then by createdAt descending", async () => {
        render(<App />);

        await waitFor(() => expect(screen.getByText("Newer todo")).toBeInTheDocument());

        const labels = screen.getAllByRole("checkbox").map((cb) => {
            const label = cb.closest("[class]")?.parentElement?.querySelector("label");
            return label?.textContent;
        });

        expect(labels).toEqual(["Newer todo", "Older todo", "Done item"]);
    });

    it("displays correct counts in footer", async () => {
        render(<App />);

        await waitFor(() => expect(screen.getByText("Todo: 2")).toBeInTheDocument());

        expect(screen.getByText("Done: 1")).toBeInTheDocument();
    });
});

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Form } from "./Form";

const getSubmitButton = () => screen.getByRole("button", { name: "Submit" });

describe("Form", () => {
    it("shows error when submitting empty text", () => {
        const onSubmit = vi.fn();
        render(<Form initialValue="" onSubmit={onSubmit} onCancel={vi.fn()} />);

        fireEvent.click(getSubmitButton());

        expect(screen.getByText("Item label cannot be empty")).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it("shows error when submitting whitespace-only text", () => {
        const onSubmit = vi.fn();
        render(<Form initialValue="   " onSubmit={onSubmit} onCancel={vi.fn()} />);

        fireEvent.click(getSubmitButton());

        expect(screen.getByText("Item label cannot be empty")).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it("clears error when user types", () => {
        render(<Form initialValue="" onSubmit={vi.fn()} onCancel={vi.fn()} />);

        fireEvent.click(getSubmitButton());
        expect(screen.getByText("Item label cannot be empty")).toBeInTheDocument();

        fireEvent.change(screen.getByRole("textbox"), { target: { value: "a" } });
        expect(screen.queryByText("Item label cannot be empty")).not.toBeInTheDocument();
    });

    it("submits trimmed value for valid input", () => {
        const onSubmit = vi.fn();
        render(<Form initialValue="  hello  " onSubmit={onSubmit} onCancel={vi.fn()} />);

        fireEvent.click(getSubmitButton());

        expect(onSubmit).toHaveBeenCalledWith("hello");
        expect(screen.queryByText("Item label cannot be empty")).not.toBeInTheDocument();
    });
});

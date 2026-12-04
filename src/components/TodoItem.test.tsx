import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoItem } from "./TodoItem";

describe("TodoItem", () => {
    const todo = { id: 1, title: "Handla", done: false };

    test("shows the title", () => {
        render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);
        expect(screen.getByText("Handla")).toBeInTheDocument();
    })

    test("calls onToggle with the id when the checkbox is clicked", async () => {
        const user = userEvent.setup();
        const onToggle = vi.fn();
        render(<TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} onEdit={vi.fn()} />);

        await user.click(screen.getByRole("checkbox"));

        expect(onToggle).toHaveBeenCalledWith(1);
    })

    test("calls onDelete with the id when the Ta bort is clicked", async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();
        render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} onEdit={vi.fn()} />);

        await user.click(screen.getByRole("button", { name: "Ta bort" }));

        expect(onDelete).toHaveBeenCalledWith(1);
    })

    test("the checkbox is ticked when the todo is done", async () => {
        render(<TodoItem todo={{ ...todo, done: true }} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);
        expect(screen.getByRole("checkbox")).toBeChecked();
    })
})
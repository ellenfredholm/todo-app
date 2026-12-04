import { render, screen } from "@testing-library/react";
import { TodoList } from "./TodoList";

describe("TodoList", () => {
    test("shows a message when there are no todos", () => {
        render(<TodoList todos={[]} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);
        expect(screen.getByText("Inga todos ännu")).toBeInTheDocument();
        expect(screen.queryByRole("list")).not.toBeInTheDocument();
    })

    test("shows every todo in the list", () => {
        const todos = [
            { id: 1, title: "Handla", done: false },
            { id: 2, title: "Städa", done: true },
        ];

        render(<TodoList todos={todos} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)

        expect(screen.getAllByRole("listitem")).toHaveLength(2);
        expect(screen.getByText("Handla")).toBeInTheDocument();
        expect(screen.getByText("Städa")).toBeInTheDocument();
    })

    test("hides the empty message when there are todos", () => {
        const todos = [{ id: 1, title: "Handla", done: false }];
        render(<TodoList todos={todos} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
        expect(screen.queryByText("Inga todos ännu")).not.toBeInTheDocument();


    })
})
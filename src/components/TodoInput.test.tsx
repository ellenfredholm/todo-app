import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoInput } from "./TodoInput";

describe("TodoInput", () => {
    test("calls on onAdd when you click the lägg till-button", async () => {
        const user = userEvent.setup();
        const onAdd = vi.fn();
        render(<TodoInput onAdd={onAdd} />);

        await user.type(screen.getByLabelText("Lägg till ny todo"), "städa");
        await user.click(screen.getByRole("button", { name: "Lägg till" }));

        expect(onAdd).toHaveBeenCalledWith("städa");
    })

    test("empties the field after adding", async () => {
        const user = userEvent.setup();
        render(<TodoInput onAdd={vi.fn()} />);

        const input = screen.getByLabelText("Lägg till ny todos");
        await user.type(input, "vattna blommor");
        await user.click(screen.getByRole("button", { name: "Lägg till" }));

        expect(input).toHaveValue("");
    }) 

    test("shows an error and does not add an empty todo", async () => {
        const user = userEvent.setup();
        const onAdd = vi.fn();
        render(<TodoInput onAdd={onAdd} />);

        await user.click(screen.getByRole("button", { name: "Lägg till" }));
        expect(screen.getByText("Måste fyllas i.")).toBeInTheDocument();
        expect(onAdd).not.toHaveBeenCalled();
    })
})
import { useState } from "react";

interface TodoInputProps {
    onAdd: (title: string) => void;
}

export const TodoInput = ({ onAdd }: TodoInputProps) => {
    const [text, setText] = useState<string>("");
    const [error, setError] = useState<string>("");

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
        e.preventDefault();

        if (text.trim() === "") {
            setError("Måste fyllas i.");
            return;
        }

        onAdd(text.trim());
        setText("");
        setError("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="new-todo">Lägg till ny todo</label>
            <input id="new-todo" type="text" value={text} onChange={(e) => {setText(e.target.value); setError("")}}></input>
            <button type="submit">Lägg till</button>
            {error && <p className="error" role="alert">{error}</p>}
        </form>
    )

}
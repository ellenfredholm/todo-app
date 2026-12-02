import { useState } from "react";

const MAX_LENGTH = 50;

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

        if (text.trim().length > MAX_LENGTH) {
            setError(`Max ${MAX_LENGTH} tecken.`);
            return;
        }

        onAdd(text.trim());
        setText("");
        setError("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="new-todo">Lägg till ny todo</label>
            <input id="new-todo" type="text" value={text} maxLength={MAX_LENGTH} onChange={(e) => {setText(e.target.value); setError("")}}></input>
            <button type="submit">Lägg till</button>
            <span className="character-count">{text.length}/{MAX_LENGTH}</span>
            {error && <p className="error" role="alert">{error}</p>}
        </form>
    )

}
import type { Todo } from "../types/todo";
import { useState } from "react";

interface ToDoItemProps {
    todo: Todo;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEdit: (id: number, newTitle: string) => void;
}


export const TodoItem = ({ todo, onToggle, onDelete, onEdit }: ToDoItemProps) => {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editText, setEditText] = useState<string>(todo.title);

    const handleSave = (): void => {
        if (editText.trim() === "") {
            return;
        }

        onEdit(todo.id, editText.trim());
        setIsEditing(false);
    }

    const handleCancel = (): void => {
        setEditText(todo.title);
        setIsEditing(false);
    }

    if (isEditing) {
        return (
            <li className="todo-editing">
                <label htmlFor={`edit-${todo.id}`}>Redigera todo</label>
                <input type="text" id={`edit-${todo.id}`} value={editText} onChange={(e) => setEditText(e.target.value)} />
                <button type="button" onClick={handleSave} className="edit-btn">Spara</button>
                <button type="button" onClick={handleCancel} className="edit-btn">Avbryt</button>
            </li>
        )
    }
    return (
        <li className={todo.done ? "todo done" : "todo"}>
            <input type="checkbox" id={`todo-${todo.id}`} checked={todo.done} onChange={() => onToggle(todo.id)}/>
            <label htmlFor={`todo-${todo.id}`}>{todo.title}</label>
            <button type="button" onClick={() => setIsEditing(true)}>Redigera</button>
            <button type="button" onClick={() => onDelete(todo.id)}>Ta bort</button>
		</li>
    )
}
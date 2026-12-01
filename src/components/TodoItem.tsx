import type { Todo } from "../types/todo";

interface ToDoItemProps {
    todo: Todo;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}


export const TodoItem = ({ todo, onToggle, onDelete }: ToDoItemProps) => {
    return (
        <li className={todo.done ? "todo done" : "todo"}>
            <input type="checkbox" id={`todo-${todo.id}`} checked={todo.done} onChange={() => onToggle(todo.id)}/>
            <label htmlFor={`todo-${todo.id}`}>{todo.title}</label>
            <button type="button" onClick={() => onDelete(todo.id)}>Ta bort</button>
		</li>
    )
}
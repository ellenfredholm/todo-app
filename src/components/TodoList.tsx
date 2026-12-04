import type { Todo } from "../types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    emptyMessage?: string;
}

export const TodoList = ({ todos, onToggle, onDelete, emptyMessage = "Inga todos ännu" }: TodoListProps) => {
    if (todos.length === 0) {
        return <p className="empty-message">{emptyMessage}</p>;
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (<TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />))}
        </ul>
    )
}
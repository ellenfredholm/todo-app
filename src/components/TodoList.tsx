import type { Todo } from "../types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    emptyMessage?: string;
    onEdit: (id: number, newTitle: string) => void;
}

export const TodoList = ({ todos, onToggle, onDelete, emptyMessage = "Inga todos ännu", onEdit }: TodoListProps) => {
    if (todos.length === 0) {
        return <p className="empty-message">{emptyMessage}</p>;
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (<TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit}/>))}
        </ul>
    )
}
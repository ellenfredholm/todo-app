
import type { Todo } from "../types/todo";

export function addTodo(todos: Todo[], title: string): Todo[] {
    const newTodo: Todo = {
        id: Date.now(),
        title: title,
        done: false,
    }

    return [...todos, newTodo];
}

export function toggleTodo(todos: Todo[], id: number): Todo[] {
    return todos.map((todo) => todo.id === id ? { ...todo, done: !todo.done } : todo);
}

export function deleteTodo(todos: Todo[], id: number): Todo[] {
    return todos.filter((todo) => todo.id !== id);
}

// export function getTodos() {
    
// }

// export function saveTodos() {
    
// }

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

const STORAGE_KEY = "todos";

export function getTodos(): Todo[] {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
        return [];
    }

    return JSON.parse(saved);
}

export function saveTodos(todos: Todo[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
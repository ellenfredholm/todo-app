
import type { Todo, Filter } from "../types/todo";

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

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
    if (filter === "done") {
        return todos.filter((todo) => todo.done);
    }

    if (filter === "notDone") {
        return todos.filter((todo) => !todo.done);
    }
    
    return todos;
}

export function searchTodos(todos: Todo[], search: string): Todo[] {
    const searchText = search.trim().toLowerCase();
    return todos.filter((todo) => todo.title.toLowerCase().includes(searchText));
}

export function sortDoneFirst(todos: Todo[]): Todo[] {
    return [...todos].sort((a, b) => Number(b.done) - Number(a.done));
}

export function updateTodo(todos: Todo[], id: number, newTitle: string): Todo[] {
    return todos.map((todo) => todo.id === id ? { ...todo, title: newTitle } : todo);
}
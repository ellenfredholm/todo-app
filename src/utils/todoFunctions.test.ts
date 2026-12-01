import { addTodo, toggleTodo, deleteTodo, getTodos, saveTodos } from "./todoFunctions.ts";

describe("addTodo", () => {
    test("adds a new todo at the end of the list", () => {
        const todos = [{ id: 1, title: "Handla", done: false }];
        const result = addTodo(todos, "Städa");

        expect(result).toHaveLength(2);
        expect(result[1].title).toBe("Städa");
        expect(result[1].done).toBe(false);
    })

    test("does not change the original list", () => {
        const todos = [{ id: 1, title: "Handla", done: false }];

        addTodo(todos, "Städa");

        expect(todos).toHaveLength(1);
    })
})

describe("toggleTodo", () => {
    test("marks a todo as done", () => {
        const todos = [{ id: 1, title: "Handla", done: false }];

        const result = toggleTodo(todos, 1);

        expect(result[0].done).toBe(true);
    })

    test("only changes the todo with that id", () => {
        const todos = [
            { id: 1, title: "Handla", done: false },
            { id: 2, title: "Städa", done: false },
        ];

        const result = toggleTodo(todos, 1);

        expect(result[1].done).toBe(false);
    })
})

describe("deleteTodo", () => {
    test("removes the todo with that id", () => {
        const todos = [
            { id: 1, title: "Handla", done: false },
            { id: 2, title: "Städa", done: false },
        ];

        const result = deleteTodo(todos, 1);

        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(2);
    })
})

describe("getTodos and saveTodos", () => {
    beforeEach(() => {
        localStorage.clear();
    })

    test("getTodos returns an empty list when nothing is saved", () => {
        expect(getTodos()).toEqual([]);
    })

    test("getTodos returns what saveTodos saved", () => {
        const todos = [{ id: 1, title: "Handla", done: false }];
        saveTodos(todos);
        expect(getTodos()).toEqual(todos);
    })
})


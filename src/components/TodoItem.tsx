import type { Todo } from "../types/todo";

interface ToDoItemProps {
    todo: Todo;
    toggleDone: (id: number) => void;
}


export const ToDoItem = ({ todo, toggleDone }: ToDoItemProps) => {
    return (
        <li>
		    <h2>{todo.title}</h2>
			<p className={todo.done ? "buttonTrue" : "buttonFalse"}>{todo.done ? "Todo klart" : "Todo ej klart"}</p>
			<button className="todoButton"onClick={() => toggleDone(todo.id)}>Markera som klar</button>
		</li>
    )
}
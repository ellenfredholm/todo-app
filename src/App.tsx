import type { Todo } from './types/todo'
import { useState } from 'react'
import './App.css'
import { addTodo, toggleTodo, deleteTodo } from "./utils/todoFunctions";
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAdd = (title: string): void => {
    setTodos(addTodo(todos, title));
  }

  const handleToggle = (id: number): void => {
    setTodos(toggleTodo(todos, id));
  }

  const handleDelete = (id: number): void => {
    setTodos(deleteTodo(todos, id));
  }



  return (
    <main>
      <h1>Todos</h1>
      <TodoInput onAdd={handleAdd} />
      <ul>
        {todos.map((todo) => (<TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />))}
      </ul>
    </main>
  )
}

export default App;

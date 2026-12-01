import type { Todo } from './types/todo'
import { useEffect, useState } from 'react'
import './App.css'
import { addTodo, toggleTodo, deleteTodo, getTodos, saveTodos } from "./utils/todoFunctions";
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => getTodos());
  
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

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
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    </main>
  )
}

export default App;

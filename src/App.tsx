import type { Todo, Filter } from './types/todo'
import { useEffect, useState } from 'react'
import './App.css'
import { addTodo, toggleTodo, deleteTodo, getTodos, saveTodos, filterTodos, searchTodos, sortDoneFirst, updateTodo } from "./utils/todoFunctions";
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { TodoControls } from './components/TodoControls';

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => getTodos());
  const [filter, setFilter] = useState<Filter>("all")
  const [search, setSearch] = useState<string>("");
  const [doneFirst, setDoneFirst] = useState<boolean>(false);
  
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

  const handleEdit = (id: number, newTitle: string): void => {
    setTodos(updateTodo(todos, id, newTitle));
  }

  const filtered = filterTodos(todos, filter);
  const searched = searchTodos(filtered, search);
  const visibleTodos = doneFirst ? sortDoneFirst(searched) : searched;
  const emptyMessage = todos.length === 0 ? "Inga todos ännu" : "Inga todos matchar filtret";



  return (
    <main>
      <h1>Todos</h1>
      <TodoInput onAdd={handleAdd} />
      <TodoControls filter={filter} onFilterChange={setFilter} search={search} onSearchChange={setSearch} doneFirst={doneFirst} onDoneFirstChange={setDoneFirst} />
      <TodoList todos={visibleTodos} onToggle={handleToggle} onDelete={handleDelete} emptyMessage={emptyMessage} onEdit={handleEdit}/>
    </main>
  )
}

export default App;

import { useState } from 'react'
import './App.css'
import AddTodo from "./components/AddTodo";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>Todo App</h1>
      <p className="subtitle">Built with React &amp; Redux Toolkit</p>

      <AddTodo />
      <TodoFilter />
      <TodoList />
    </div>
  )
}

export default App

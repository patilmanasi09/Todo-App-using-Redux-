import { useSelector } from "react-redux";
import { selectVisibleTodos } from "../features/todo/todoSlice";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const todos = useSelector(selectVisibleTodos);

  if (todos.length === 0) {
    return <p className="empty-state">No tasks here. Add one above.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

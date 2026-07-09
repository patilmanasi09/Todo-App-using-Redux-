import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, editTodo, toggleComplete } from "../features/todo/todoSlice";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      dispatch(editTodo({ id: todo.id, title: trimmed }));
    }
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch(toggleComplete(todo.id))}
      />

      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
        />
      ) : (
        <span className="todo-title" onDoubleClick={() => setIsEditing(true)}>
          {todo.title}
        </span>
      )}

      <div className="todo-actions">
        <button onClick={() => setIsEditing((v) => !v)}>
          {isEditing ? "Save" : "Edit"}
        </button>
        <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
      </div>
    </li>
  );
}

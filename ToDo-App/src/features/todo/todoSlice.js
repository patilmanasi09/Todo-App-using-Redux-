import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [
  ],
  filter: "all", // 'all', 'completed' , 'pending'
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.todos.push(action.payload);
      },
      prepare: (title) => ({
        payload: { id: nanoid(), title, completed: false },
      }),
    },
    editTodo: (state, action) => {
      const { id, title } = action.payload;
      const todo = state.todos.find((t) => t.id === id);
      if (todo) {
        todo.title = title;
      }
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    },
    toggleComplete: (state, action) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTodo, editTodo, deleteTodo, toggleComplete, setFilter } =
  todoSlice.actions;

// Selectors
export const selectFilter = (state) => state.todo.filter;
export const selectAllTodos = (state) => state.todo.todos;

export const selectVisibleTodos = (state) => {
  const { todos, filter } = state.todo;
  switch (filter) {
    case "completed":
      return todos.filter((t) => t.completed);
    case "pending":
      return todos.filter((t) => !t.completed);
    default:
      return todos;
  }
};

export default todoSlice.reducer;

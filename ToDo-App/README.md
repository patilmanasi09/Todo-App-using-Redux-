# Todo App — Redux Toolkit

A Todo App built with React + Redux Toolkit, matching the assignment spec: add, edit, delete, mark complete/pending, and filter (All / Completed / Pending).

## Folder structure

```
src/
├── app/
│   └── store.js
├── features/
│   └── todo/
│       └── todoSlice.js
├── components/
│   ├── AddTodo.jsx
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   └── TodoFilter.jsx
├── App.jsx
└── main.jsx
```

## Todo object structure

```js
{
  id: "abc123",     // generated with nanoid
  title: "Learn Redux Toolkit",
  completed: false
}
```

## Redux Toolkit pieces used

- `configureStore()` — in `src/app/store.js`
- `createSlice()` — in `src/features/todo/todoSlice.js`
- `useSelector()` — in `TodoList.jsx`, `TodoFilter.jsx`
- `useDispatch()` — in `AddTodo.jsx`, `TodoItem.jsx`, `TodoFilter.jsx`
- Actions with payload — `addTodo`, `editTodo`, `deleteTodo`, `toggleComplete`, `setFilter`
- Array methods — `map()`, `filter()`, `find()` inside the slice's selectors/reducers

## Run it locally

This project wasn't built/installed inside this sandbox (no network access here), so run it on your own machine:

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

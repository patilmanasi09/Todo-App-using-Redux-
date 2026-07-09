import { useDispatch, useSelector } from "react-redux";
import { selectFilter, setFilter } from "../features/todo/todoSlice";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "completed", label: "Completed" },
  { key: "pending", label: "Pending" },
];

export default function TodoFilter() {
  const activeFilter = useSelector(selectFilter);
  const dispatch = useDispatch();

  return (
    <div className="todo-filter">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          className={activeFilter === key ? "active" : ""}
          onClick={() => dispatch(setFilter(key))}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

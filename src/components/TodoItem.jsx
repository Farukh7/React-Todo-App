import { useState } from "react";

const TodoItem = ({ todo, toggleTodo, deleteTodo, setTodos }) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.title);

  const saveEdit = () => {
    if (!value.trim()) {
      deleteTodo(todo.id);
    } else {
      setTodos((prev) =>
        prev.map((t) =>
          t.id === todo.id ? { ...t, title: value } : t
        )
      );
    }
    setEditing(false);
  };

  return (
    <li className="relative border-b border-gray-200 text-2xl bg-white">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="
          absolute left-4 top-4
          w-7 h-7
          rounded-full
          border border-gray-300
          appearance-none
          cursor-pointer
          checked:bg-green-400
          checked:border-green-400
          checked:before:content-['✓']
          checked:before:flex
          checked:before:items-center
          checked:before:justify-center
          checked:before:text-white
        "
      />

      {!editing ? (
        <label
          onDoubleClick={() => setEditing(true)}
          className={`block pl-16 pr-12 py-4 cursor-pointer ${
            todo.completed
              ? "line-through text-gray-300"
              : "text-gray-700"
          }`}
        >
          {todo.title}
        </label>
      ) : (
        <input
          className="w-full pl-16 py-4 outline-none"
          value={value}
          autoFocus
          onChange={(e) => setValue(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => e.key === "Enter" && saveEdit()}
        />
      )}

      <button
        onClick={() => deleteTodo(todo.id)}
        className="absolute right-4 top-3 text-3xl text-red-400 hover:text-red-600"
      >
        ×
      </button>
    </li>
  );
};

export default TodoItem;

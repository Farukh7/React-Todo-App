import { useState } from "react";

const Header = ({ addTodo, toggleAll, todos }) => {
  const [text, setText] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && text.trim()) {
      addTodo(text.trim());
      setText("");
    }
  };

  const allCompleted = todos.length > 0 && todos.every((t) => t.completed);

  return (
    <header className="relative">
      <h1 className="absolute -top-32 w-full text-center text-[80px] font-thin text-red-400">
        todos
      </h1>

      {todos.length > 0 && (
        <div
          onClick={() => toggleAll(!allCompleted)}
          className={`absolute left-4 top-5 text-2xl rotate-90 cursor-pointer select-none ${
            allCompleted ? "text-gray-600" : "text-gray-300"
          }`}
        >
          ❯
        </div>
      )}

      <input
        className="w-full pl-16 pr-4 py-4 text-2xl border outline-none placeholder:italic"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </header>
  );
};

export default Header;

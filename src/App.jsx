import { useState } from "react";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTodo = (title) => {
    setTodos([...todos, { id: Date.now(), title, completed: false }]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleAll = (checked) => {
    setTodos(todos.map((t) => ({ ...t, completed: checked })));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const visibleTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const itemsLeft = todos.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <section className="w-137 mt-32  ">
        <Header addTodo={addTodo} toggleAll={toggleAll} todos={todos} />

        {todos.length > 0 && (
          <TodoList
            todos={visibleTodos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            setTodos={setTodos}
          />
        )}

        {todos.length > 0 && (
          <Footer
            itemsLeft={itemsLeft}
            filter={filter}
            setFilter={setFilter}
            clearCompleted={clearCompleted}
          />
        )}
      </section>
    </div>
  );
};

export default App;

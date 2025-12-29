import TodoItem from "./TodoItem";

const TodoList = ({ todos, toggleTodo, deleteTodo, setTodos }) => {
  return (
    <ul className="border-t border-gray-200">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          setTodos={setTodos}
        />
      ))}
    </ul>
  );
};

export default TodoList;

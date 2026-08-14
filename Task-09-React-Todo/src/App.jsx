import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import "./style.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const savedTodos =
      JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(savedTodos);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId
            ? { ...todo, text }
            : todo
        )
      );
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text,
        completed: false,
      };

      setTodos([...todos, newTodo]);
    }
  };

  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  const editTodo = (id) => {
    setEditId(id);
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed")
      return todo.completed;

    if (filter === "pending")
      return !todo.completed;

    return true;
  });

  const completedTasks =
    todos.filter((todo) => todo.completed).length;

  const pendingTasks =
    todos.filter((todo) => !todo.completed).length;

  return (
    <div className="app">
      <div className="todo-container">

        <h1>🚀 TaskFlow Pro</h1>

        <p className="subtitle">
          Smart React To-Do Manager with Local Storage
        </p>

        <TodoForm
          addTodo={addTodo}
          todos={todos}
          editId={editId}
        />

        <div className="filters">

          <button
            className={
              filter === "all" ? "active" : ""
            }
            onClick={() => setFilter("all")}
          >
            All Tasks
          </button>

          <button
            className={
              filter === "completed"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter("completed")
            }
          >
            Completed
          </button>

          <button
            className={
              filter === "pending"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter("pending")
            }
          >
            Pending
          </button>

        </div>

        <div className="todo-list">

          {filteredTodos.length === 0 ? (
            <div className="empty-message">
              No tasks found.
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                toggleComplete={toggleComplete}
                editTodo={editTodo}
              />
            ))
          )}

        </div>

        <div className="stats">
          <span>
            📋 Total Tasks: {todos.length}
          </span>

          <span>
             Completed: {completedTasks}
          </span>

          <span>
            ⏳ Pending: {pendingTasks}
          </span>
        </div>

      </div>
    </div>
  );
}

export default App;
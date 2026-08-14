import { useState, useEffect } from "react";

function TodoForm({ addTodo, todos, editId }) {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (editId) {
      const todo = todos.find((t) => t.id === editId);
      if (todo) setInput(todo.text);
    }
  }, [editId, todos]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) {
      alert("Task cannot be empty");
      return;
    }

    addTodo(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">

      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">
        {editId ? "Update" : "Add"}
      </button>

    </form>
  );
}

export default TodoForm;
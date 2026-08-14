function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {
  return (
    <div className="todo-item">

      <span
        className={todo.completed ? "completed" : ""}
      >
        {todo.text}
      </span>

      <div className="actions">

        <button
          onClick={() => toggleComplete(todo.id)}
        >
          ✓
        </button>

        <button
          onClick={() => editTodo(todo.id)}
        >
          ✏
        </button>

        <button
          onClick={() => deleteTodo(todo.id)}
        >
          🗑
        </button>

      </div>
    </div>
  );
}

export default TodoItem;
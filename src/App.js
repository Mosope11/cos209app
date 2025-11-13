import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [isEditing, setIsEditing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (title.trim() === "" || description.trim() === "") return;

    if (isEditing) {
      const updatedTodos = [...todos];
      updatedTodos[currentIndex] = {
        ...updatedTodos[currentIndex],
        title,
        description,
      };
      setTodos(updatedTodos);
      setIsEditing(false);
      setCurrentIndex(null);
    } else {
      setTodos([...todos, { title, description, completed: false }]);
    }

    setTitle("");
    setDescription("");
  };

  const toggleTask = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const editTask = (index) => {
    const task = todos[index];
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(true);
    setCurrentIndex(index);
  };

  return (
    <div className="app">
      <h1>Todo List</h1>

      <div className="input-area">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title..."
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Task description..."
        />
        <button onClick={addTask}>{isEditing ? "Update" : "Add"}</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <div className="task-info" onClick={() => toggleTask(index)}>
              <h3>{todo.title}</h3>
              <p>{todo.description}</p>
            </div>
            <div className="actions">
              <button onClick={() => editTask(index)}>Edit</button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

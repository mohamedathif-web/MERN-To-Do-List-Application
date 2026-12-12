import React, { useEffect, useState } from "react";
import TaskList from "./TaskList";
import axios from "axios";
import "./index.css";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const List = () => {
  const [task, setTask] = useState([]);
  const [name, setName] = useState("");

  const handleClick = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setName(trimmedName);
    let res = await axios.get(`${API_URL}/task`);
    let tasks = res.data;
    let duplicates = tasks.filter((item) => {
      return item.taskName === trimmedName;
    });
    if (duplicates.length > 0) {
      alert("This name already exist");
      return;
    }

    await axios
      .post(`${API_URL}/task`, { data: { name: trimmedName, id: Date.now() } })
      .then((res) => setTask(res.data))
      .catch((err) => console.log(err));
    setName("");
  };

  useEffect(() => {
    axios
      .get(`${API_URL}/task`)
      .then((res) => setTask(res.data))
      .catch((e) => console.log(e));
  }, []);

  return (
    <main className="app-shell">
      <section className="todo-card">
        <header className="todo-header">
          <div>
            <h1 className="todo-title">My Tasks</h1>
            <p className="todo-subtitle">Stay organized and get things done</p>
          </div>
          <span className="task-count">
            {task.length} {task.length === 1 ? "task" : "tasks"}
          </span>
        </header>

        <div className="input-group">
          <input
            className="task-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? handleClick() : null)}
            placeholder="Add a new task..."
          />
          <button className="btn btn-primary" onClick={handleClick}>
            Add Task
          </button>
        </div>

        <TaskList task={task} setTask={setTask} />
      </section>
    </main>
  );
};

export default List;

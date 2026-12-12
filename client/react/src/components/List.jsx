import React, { useEffect } from "react";
import { useState } from "react";
import TaskList from "./TaskList";
import axios from "axios";
import "./index.css";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const List = () => {
  const [task, setTask] = useState([]);
  const [name, setName] = useState("");
  const handleClick = async () => {
    if ((name === "") & (name.trim() === "")) return;
    setName(name.trim());
    let res = await axios.get(`${API_URL}/task`);
    let tasks = res.data;
    let duplicates = tasks.filter((item) => {
      return item.taskName === name;
    });
    if (duplicates.length > 0) {
      alert("This name already exist");
      return;
    }
    //  setTaskName([...taskName, name]);

    await axios
      .post(`${API_URL}/task`, { data: { name: name, id: Date.now() } })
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
    <>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => (e.key === "Enter" ? handleClick() : null)}
        placeholder="Enter tasks..."
      />
      <button onClick={handleClick}>Submit</button>
      <TaskList task={task} setTask={setTask} />
    </>
  );
};

export default List;

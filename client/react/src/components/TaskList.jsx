import axios from "axios";
import React from "react";
import { useState } from "react";
import "./index.css";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const TaskList = ({ task, setTask }) => {
  const editNameHandler = (e, id) => {
    const value = e.target.value;
    let edit = task.map((item) => {
      return item.id === id ? { ...item, editedName: value } : item;
    });
    setTask(edit);
    axios.put(`${API_URL}/task/${id}`, { editedName: value });
  };

  const handleEdit = (id) => {
    axios.put(`${API_URL}/update/${id}`).then((res) => setTask(res.data));
  };

  const handleCancel = (id, taskName) => {
    axios
      .put(`${API_URL}/cancel?id=${id}&taskName=${taskName}`)
      .then((res) => setTask(res.data));
  };

  const handleDelete = (id) => {
    axios.delete(`${API_URL}/task/${id}`).then((res) => setTask(res.data));
  };

  const handleTick = async (id, editedName) => {
    let latest = await axios.get(`${API_URL}/task`);
    let latestTask = latest.data;
    let duplicates = latestTask.filter((item) => {
      return editedName === item.taskName && item.id !== id;
    });
    if (duplicates.length > 0) {
      alert("This task is already exist");
      return;
    }
    if (!editedName.trim()) {
      return;
    }
    await axios
      .put(`${API_URL}/edit?id=${id}&editedName=${editedName}`)
      .then((res) => setTask(res.data));
  };

  return (
    <ul>
      {task.map((item) => {
        return item.isEditable ? (
          <li key={item.id}>
            <input
              type="text"
              placeholder="Edit task name"
              value={item.editedName}
              onChange={(e) => editNameHandler(e, item.id)}
              onKeyDown={(e) =>
                e.key === "Enter" ? handleTick(item.id, item.editedName) : null
              }
            />
            <button onClick={() => handleTick(item.id, item.editedName)}>
              tick
            </button>
            <button onClick={() => handleCancel(item.id, item.taskName)}>
              cancel
            </button>
          </li>
        ) : (
          <li key={item.id}>
            {item.taskName}
            <button onClick={() => handleEdit(item.id)}>edit</button>
            <button onClick={() => handleDelete(item.id)}>delete</button>
          </li>
        );
      })}
    </ul>
  );
};

export default TaskList;

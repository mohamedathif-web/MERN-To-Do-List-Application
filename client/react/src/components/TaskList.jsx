import axios from "axios";
import React from "react";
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

  if (task.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">No tasks yet</p>
        <p className="empty-text">Add your first task above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {task.map((item) => {
        return item.isEditable ? (
          <li key={item.id} className="task-item task-item-editing">
            <input
              className="edit-input"
              type="text"
              placeholder="Edit task name"
              value={item.editedName}
              onChange={(e) => editNameHandler(e, item.id)}
              onKeyDown={(e) =>
                e.key === "Enter" ? handleTick(item.id, item.editedName) : null
              }
              autoFocus
            />
            <div className="task-actions">
              <button
                className="btn btn-save"
                onClick={() => handleTick(item.id, item.editedName)}
                title="Save"
              >
                Save
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => handleCancel(item.id, item.taskName)}
                title="Cancel"
              >
                Cancel
              </button>
            </div>
          </li>
        ) : (
          <li key={item.id} className="task-item">
            <span className="task-bullet" aria-hidden="true" />
            <span className="task-name">{item.taskName}</span>
            <div className="task-actions">
              <button
                className="btn btn-edit"
                onClick={() => handleEdit(item.id)}
              >
                Edit
              </button>
              <button
                className="btn btn-delete"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default TaskList;

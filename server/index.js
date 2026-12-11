const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Task = require("./model/taskModel");

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.DB_URL);

app.get("/task", async (req, res) => {
  const task = await Task.find();
  res.send(task);
});

app.post("/task", async (req, res) => {
  await Task.create({
    taskName: req.body.data.name,
    isCompleted: false,
    isEditable: false,
    editedName: req.body.data.name,
    id: req.body.data.id,
  });

  const task = await Task.find();
  res.send(task);
});

app.put("/task/:id", async (req, res) => {
  let id = Number(req.params.id);
  let editedName = req.body.editedName;
  await Task.updateOne({ id: id }, { $set: { editedName: editedName } });

  let task = await Task.find();
  res.send(task);
});

app.put("/update/:id", async (req, res) => {
  let id = Number(req.params.id);

  await Task.updateOne({ id: id }, { $set: { isEditable: true } });
  let task = await Task.find();
  res.send(task);
});

app.put("/cancel", async (req, res) => {
  let id = Number(req.query.id);
  let name = req.query.taskName;
  await Task.updateOne(
    { id: id },
    { $set: { isEditable: false, editedName: name } },
  );
  const task = await Task.find();
  res.send(task);
});

app.put("/edit", async (req, res) => {
  let id = Number(req.query.id);
  let editedName = req.query.editedName;
  await Task.updateOne(
    { id: id },
    { $set: { isEditable: false, taskName: editedName } },
  );
  const task = await Task.find();
  res.send(task);
});

app.delete("/task/:id", async (req, res) => {
  let id = Number(req.params.id);
  let task = await Task.deleteOne({ id: id });
  let allTask = await Task.find();
  // let filteredTask = task.filter((item) => item.id !== id);
  res.send(allTask);
});

app.put("/task", async (req, res) => {
  let id = Number(req.query.id);
  let editedName = String(req.query.editedName);
  await Task.updateOne({ id: id }, { $set: { editedName: editedName } });
  console.log(editedName);

  // let editedTasks = await Task.find();
  // res.send(editedTasks);
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

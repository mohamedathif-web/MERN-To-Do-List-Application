const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  taskName: String,
  isCompleted: Boolean,
  isEditable: Boolean,
  editedName: String,
  id: Number,
});


const taskModel = mongoose.model("task_details", taskSchema);

module.exports = taskModel;
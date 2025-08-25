// controllers/taskController.js
const taskService = require("../data/taskService");

// GET /tasks
exports.getTasks = (req, res) => {
  res.json(taskService.getAllTasks());
};

// GET /tasks/:id
exports.getTask = (req, res) => {
  const id = parseInt(req.params.id);
  const task = taskService.getTaskById(id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

// POST /tasks
exports.createTask = (req, res) => {
  const { title, description, dueDate, status } = req.body;
  if (!title || !description || !dueDate || !status) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const newTask = taskService.createTask(title, description, dueDate, status);
  res.status(201).json(newTask);
};

// PUT /tasks/:id
exports.updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const updatedTask = taskService.updateTask(id, req.body);
  if (!updatedTask) return res.status(404).json({ message: "Task not found" });
  res.json(updatedTask);
};

// DELETE /tasks/:id
exports.deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const deletedTask = taskService.deleteTask(id);
  if (!deletedTask) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted successfully" });
};

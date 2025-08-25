// data/taskService.js
const Task = require("../models/task");

let tasks = []; // In-memory store
let currentId = 1;

// Get all tasks
function getAllTasks() {
  return tasks;
}

// Get a task by ID
function getTaskById(id) {
  return tasks.find((task) => task.id === id);
}

// Create new task
function createTask(title, description, dueDate, status) {
  const newTask = new Task(currentId++, title, description, dueDate, status);
  tasks.push(newTask);
  return newTask;
}

// Update task
function updateTask(id, updatedFields) {
  const task = getTaskById(id);
  if (!task) return null;
  Object.assign(task, updatedFields);
  return task;
}

// Delete task
function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;
  return tasks.splice(index, 1)[0];
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};

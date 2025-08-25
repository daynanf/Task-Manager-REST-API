// models/task.js
class Task {
  constructor(id, title, description, dueDate, status) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.status = status; // e.g. "pending", "completed"
  }
}

module.exports = Task;

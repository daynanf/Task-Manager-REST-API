// server.js
const express = require("express");
const app = express();
const taskRoutes = require("./routes/taskRoutes");

app.use(express.json()); // Middleware to parse JSON
app.use("/tasks", taskRoutes); // Use routes

// Default route
app.get("/", (req, res) => {
  res.send("Task Manager API is running 🚀");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

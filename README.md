# 🚀 Task Management REST API (Node.js + Express)

A simple yet powerful **Task Management API** built with **Node.js** and **Express.js**.  
This project demonstrates clean code architecture (MVC), proper RESTful design, and in-memory data management.  

> ✅ Built as part of backend learning journey — clean, maintainable, and production-ready structure.

---

## 📂 Project Structure
task_manager/
├── server.js # Application entry point
├── controllers/ # Request/response handlers
│ └── taskController.js
├── models/ # Task model (blueprint)
│ └── task.js
├── data/ # In-memory data logic
│ └── taskService.js
├── routes/ # API routes
│ └── taskRoutes.js
├── package.json # Project config

---

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>

2. **Install dependencies**
    ```bash
    npm install

3. **Run the server(auto-restarts with nodemon)**
    ```bash
    npm start

4. **Access the API**
    ```arduino
    http://localhost:3000
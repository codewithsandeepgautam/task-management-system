# Task Management System

A **Full Stack Task Management System** built using **Node.js, Express, MongoDB, React, and TypeScript**.

This application allows users to **create, manage, update, delete, search, and filter tasks** with pagination support and a clean user interface.

---

# Features

* Create Task
* View All Tasks
* Update Task Status
* Delete Task
* Search Tasks
* Filter Tasks by Status
* Pagination Support
* Form Validation using **Zod**
* Toast Notifications
* Clean & Responsive UI

---

# Installation Steps

### Clone the Repository

```bash
git clone <repository-url>
cd task-management-system
```

---

# 🖥 Run Backend

### Step 1: Go to Backend Folder

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create `.env` File

Create a `.env` file inside the **backend folder**.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### Step 4: Start Backend Server

```bash
npm run dev
```

Backend will run on:

```
http://localhost:5000
```

---

# Run Frontend

### Step 1: Open a New Terminal

Navigate to the frontend folder.

```bash
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Frontend

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

# Tech Stack

## Frontend

* React
* TypeScript
* CSS

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

---

# API Endpoints

| Method | Endpoint   | Description     |
| ------ | ---------- | --------------- |
| GET    | /tasks     | Get all tasks   |
| POST   | /tasks     | Create new task |
| PUT    | /tasks/:id | Update task     |
| DELETE | /tasks/:id | Delete task     |

---


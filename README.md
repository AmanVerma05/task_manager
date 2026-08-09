# 📌 Full Stack Task Manager

A full-stack Task Management application that allows users to register, authenticate, and manage their own tasks through a React frontend and REST API.

Built to demonstrate **JWT authentication, user-specific CRUD operations, REST API development, MongoDB integration, and full-stack application architecture**.

---

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-000?logo=react)
![Vite](https://img.shields.io/badge/Vite-000?logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-000?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-000?logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-000?logo=jsonwebtokens)
![JavaScript](https://img.shields.io/badge/JavaScript-000?logo=javascript)

---

## 🚀 Features

- User registration and login
- JWT-based authentication
- User-specific task management
- Create, read, update, and delete tasks
- Task status management:
  - Pending
  - In Progress
  - Completed
- Express REST API with request validation
- MongoDB database integration
- Demo data seeding
- Responsive React + Vite frontend

---

## 📸 Screenshots

> Application screenshots will be added here.

<!--
Example:

### Login
![Login Screen](./screenshots/login.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Task Management
![Tasks](./screenshots/tasks.png)
-->

---

## 📁 Project Structure

```text
fullstack-task-manager/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── ...
│
├── frontend/
│   ├── src/
│   └── ...
│
└── README.md
```

The application follows a separated frontend/backend architecture, with the React client communicating with the Express REST API.

---

## 🔐 Authentication Flow

1. User registers or logs in through the frontend.
2. The backend validates the supplied credentials.
3. A JWT is generated after successful authentication.
4. Authenticated requests use the token to access protected functionality.
5. Tasks are associated with their respective users.

---

## 📋 Task Model

Each task contains information such as:

```text
title
status
createdBy
createdAt
```

Supported task statuses:

```text
pending
in-progress
completed
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/AmanVerma05/fullstack-task-manager.git
cd fullstack-task-manager
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm start
```

Configure the required environment variables inside the `.env` file before starting the server.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The React development server will start using Vite.

---

## 🌱 Demo Data

The project includes a seed script containing:

- 2 demo users
- 3 demo tasks for each user

This makes it easier to test user-specific task functionality locally.

---

## 🔑 Demo Credentials

| User | Email | Password |
|---|---|---|
| User 1 | user1@example.com | password123 |
| User 2 | user2@example.com | password123 |

> These accounts contain seeded demo data and are intended only for local development and testing.

---

## 🔒 Security

- JWT-based authentication
- Protected user-specific functionality
- Request validation
- Environment-based configuration
- Sensitive configuration is kept outside the source code using environment variables

---

## 👨‍💻 Author

**Aman Verma**

Full Stack Developer | React.js | Node.js | React Native | AWS | AI Integration

[LinkedIn](https://www.linkedin.com/in/aman-verma-237907230) • [GitHub](https://github.com/AmanVerma05)

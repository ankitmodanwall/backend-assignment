# 🚀 Backend Developer Assignment - Task Management System

## 📌 Project Overview

This project is a **Task Management System** built as part of the Backend Developer Internship Assignment.

The application demonstrates:

* User Authentication using JWT
* Password Hashing with bcrypt
* Protected Routes
* Role-Based User Structure
* Task CRUD Operations
* MySQL Database Integration
* React Frontend Integration
* Scalable Backend Architecture

---

# 🛠 Tech Stack

## Backend

* Node.js
* Express.js
* MySQL
* Sequelize ORM
* JWT Authentication
* bcryptjs
* dotenv
* cors

## Frontend

* React.js
* Vite
* Axios
* React Router DOM

---

# 📂 Project Structure

```text
backend-assignment
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env
│   └── server.js
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
└── README.md
```

---

# ✨ Features

## Authentication

✅ User Registration

✅ User Login

✅ Password Hashing

✅ JWT Token Generation

✅ Protected Routes

---

## Task Management

✅ Create Task

✅ View Tasks

✅ Get Task By ID

✅ Delete Task

✅ Update Task API Support

---

## Security

✅ JWT Authentication

✅ Password Encryption using bcrypt

✅ Protected API Access

✅ Secure Database Integration

---

# 🗄 Database

### Database Name

```text
backend_assignment
```

### Database

```text
MySQL
```

### ORM

```text
Sequelize
```

---

# 🔗 API Endpoints

## Authentication APIs

### Register User

```http
POST /api/auth/register
```

Request Body

```json
{
  "name": "Ankit",
  "email": "ankit@gmail.com",
  "password": "123456"
}
```

---

### Login User

```http
POST /api/auth/login
```

Request Body

```json
{
  "email": "ankit@gmail.com",
  "password": "123456"
}
```

Response

```json
{
  "message": "Login Successful",
  "token": "JWT_TOKEN"
}
```

---

## Protected Route

```http
GET /api/profile
```

Header

```text
Authorization: Bearer JWT_TOKEN
```

---

## Task APIs

### Create Task

```http
POST /api/tasks
```

### Get All Tasks

```http
GET /api/tasks
```

### Get Task By ID

```http
GET /api/tasks/:id
```

### Update Task

```http
PUT /api/tasks/:id
```

### Delete Task

```http
DELETE /api/tasks/:id
```

---

# ⚙️ Installation & Setup

## Backend Setup

```bash
cd backend
npm install
node server.js
```

Backend URL

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL

```text
http://localhost:5173
```

---

# 🔐 Authentication Flow

```text
Register User
      ↓
Login User
      ↓
Receive JWT Token
      ↓
Store Token
      ↓
Access Protected APIs
      ↓
Perform CRUD Operations
```

---

# 📈 Scalability Considerations

This project follows a modular architecture and can be extended with:

* Redis Caching
* Docker Deployment
* Load Balancing
* Microservices Architecture
* API Gateway
* Centralized Logging
* CI/CD Pipelines

---

# 🚀 Future Enhancements

* Swagger Documentation
* Admin Dashboard
* Refresh Tokens
* Role-Based Access Control
* Docker Containerization
* Automated Testing
* Task Update UI Improvements

---

# 👨‍💻 Author

**Ankit Modanwal**

B.Tech Information Technology

Backend Developer Internship Assignment Submission

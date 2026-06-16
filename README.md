# Backend API Development - Project 2

This project is developed as part of the DecodeLabs Industrial Training Program (Batch 2026). The objective of this project is to understand the fundamentals of backend development by creating REST APIs using Node.js and Express.js.

## 🚀 Features

- Create REST APIs using Express.js
- Handle GET, POST, PUT, and DELETE requests
- Input validation
- Proper JSON responses
- Error handling
- Organized folder structure
- Beginner-friendly code

## 📂 Project Structure

```
project-folder/
│
├── controllers/
│   └── taskController.js
│
├── routes/
│   └── taskRoutes.js
│
├── server.js
├── package.json
└── README.md
```

## 🛠 Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API

## 📦 Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move to the project directory:

```bash
cd project-folder
```

Install dependencies:

```bash
npm install
```

## ▶️ Run the Project

Start the server:

```bash
npm start
```

or

```bash
node server.js
```

The server will run on:

```
http://localhost:5000
```

## 📌 API Endpoints

### Get All Tasks

```http
GET /api/tasks
```

Response:

```json
[
  {
    "id": 1,
    "title": "Learn Node.js",
    "status": "Pending"
  }
]
```

---

### Get Task By ID

```http
GET /api/tasks/:id
```

---

### Create New Task

```http
POST /api/tasks
```

Request Body:

```json
{
  "title": "Build API",
  "status": "Completed"
}
```

---

### Update Task

```http
PUT /api/tasks/:id
```

---

### Delete Task

```http
DELETE /api/tasks/:id
```

## ✅ Key Concepts Covered

- Express Server Setup
- Routing
- Controllers
- CRUD Operations
- JSON Data Handling
- Input Validation
- HTTP Status Codes
- Error Handling

## 🎯 Learning Outcome

By completing this project, I gained practical experience in backend development and learned how to build RESTful APIs using Node.js and Express.js. This project helped me understand server-side logic, request handling, and API development fundamentals.

---

### Developed as part of DecodeLabs Industrial Training Program (Batch 2026).

⭐ Feel free to explore and improve the project.
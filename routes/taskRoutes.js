// Import Express and create a router
const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// Define routes and link them to controller functions

// GET /api/tasks - Get all tasks
router.get('/tasks', getAllTasks);

// GET /api/tasks/:id - Get a single task by ID
router.get('/tasks/:id', getTaskById);

// POST /api/tasks - Create a new task
router.post('/tasks', createTask);

// PUT /api/tasks/:id - Update an existing task
router.put('/tasks/:id', updateTask);

// DELETE /api/tasks/:id - Delete a task
router.delete('/tasks/:id', deleteTask);

// Export the router to be used in server.js
module.exports = router;

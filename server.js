// Import required modules
const express = require('express');

// Import routes
const taskRoutes = require('./routes/taskRoutes');

// Create an Express application
const app = express();

// Define the port number
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
// This allows us to access req.body in our controllers
app.use(express.json());

// Middleware to parse URL-encoded data (form data)
app.use(express.urlencoded({ extended: true }));

// Basic route for testing if server is running
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to Task API",
    version: "1.0.0",
    endpoints: {
      getAllTasks: "GET /api/tasks",
      getTaskById: "GET /api/tasks/:id",
      createTask: "POST /api/tasks",
      updateTask: "PUT /api/tasks/:id",
      deleteTask: "DELETE /api/tasks/:id"
    }
  });
});

// Mount the task routes under /api prefix
app.use('/api', taskRoutes);

// 404 Error Handler - for routes that don't exist
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Global Error Handler - for any other errors
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong on the server"
  });
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints are available at http://localhost:${PORT}/api`);
});

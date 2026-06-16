// Sample data - In-memory storage using an array
// In a real application, this would be a database
let tasks = [
  {
    id: 1,
    title: "Learn Node.js basics",
    status: "completed"
  },
  {
    id: 2,
    title: "Build a REST API with Express",
    status: "in-progress"
  },
  {
    id: 3,
    title: "Deploy the application",
    status: "pending"
  }
];

// Counter for generating unique IDs
let nextId = 4;

// GET /api/tasks - Get all tasks
const getAllTasks = (req, res) => {
  try {
    // Return all tasks with 200 OK status
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    // Handle any unexpected errors
    res.status(500).json({
      success: false,
      message: "Server error occurred while fetching tasks"
    });
  }
};

// GET /api/tasks/:id - Get a single task by ID
const getTaskById = (req, res) => {
  try {
    // Convert the id parameter to a number
    const taskId = parseInt(req.params.id);

    // Find the task with the matching ID
    const task = tasks.find(t => t.id === taskId);

    // If task not found, return 404
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${taskId} not found`
      });
    }

    // Return the found task
    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error occurred while fetching the task"
    });
  }
};

// POST /api/tasks - Create a new task
const createTask = (req, res) => {
  try {
    // Extract title and status from request body
    const { title, status } = req.body;

    // Validate required fields
    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required"
      });
    }

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required"
      });
    }

    // Create a new task object
    const newTask = {
      id: nextId++,
      title: title,
      status: status
    };

    // Add the new task to the array
    tasks.push(newTask);

    // Return the created task with 201 Created status
    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: newTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error occurred while creating the task"
    });
  }
};

// PUT /api/tasks/:id - Update an existing task
const updateTask = (req, res) => {
  try {
    // Convert the id parameter to a number
    const taskId = parseInt(req.params.id);

    // Find the index of the task to update
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    // If task not found, return 404
    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${taskId} not found`
      });
    }

    // Extract title and status from request body
    const { title, status } = req.body;

    // Update the task (only update fields that are provided)
    if (title !== undefined) {
      tasks[taskIndex].title = title;
    }

    if (status !== undefined) {
      tasks[taskIndex].status = status;
    }

    // Return the updated task
    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: tasks[taskIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error occurred while updating the task"
    });
  }
};

// DELETE /api/tasks/:id - Delete a task
const deleteTask = (req, res) => {
  try {
    // Convert the id parameter to a number
    const taskId = parseInt(req.params.id);

    // Find the index of the task to delete
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    // If task not found, return 404
    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${taskId} not found`
      });
    }

    // Remove the task from the array
    tasks.splice(taskIndex, 1);

    // Return success message with 200 OK status
    res.status(200).json({
      success: true,
      message: `Task with ID ${taskId} deleted successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error occurred while deleting the task"
    });
  }
};

// Export all controller functions
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};

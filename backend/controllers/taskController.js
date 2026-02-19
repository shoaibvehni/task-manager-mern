/**
 * TASK CONTROLLER
 * Purpose: Business logic for task operations
 * This handles: GET, POST, PUT, DELETE operations
 * 
 * FLOW: Route → Controller → Model → Database → Response
 */

const Task = require('../models/Task');

// ═══════════════════════════════════════════════════════════════════
//  FUNCTION 1: GET ALL TASKS
// ═══════════════════════════════════════════════════════════════════

/**
 * Purpose: Fetch all tasks from database
 * Parameters: 
 *   - req: incoming request object
 *   - res: outgoing response object
 * Returns: JSON response with all tasks
 * 
 * Example: GET /api/tasks
 * Response: { success: true, count: 5, data: [...tasks] }
 */

exports.getAllTasks = async (req, res) => {
  try {
    // LINE 1: Query database for ALL tasks
    // await = wait for database response
    const tasks = await Task.find();

    // LINE 2: Send successful response
    // status(200) = HTTP 200 = OK
    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      count: tasks.length,           // How many tasks?
      data: tasks                    // The actual tasks
    });

  } catch (error) {
    // LINE 3: If anything goes wrong, catch error
    console.error('Error in getAllTasks:', error);
    
    res.status(500).json({           // 500 = Server Error
      success: false,
      message: 'Error fetching tasks',
      error: error.message
    });
  }
};

// ═══════════════════════════════════════════════════════════════════
//  FUNCTION 2: CREATE NEW TASK
// ═══════════════════════════════════════════════════════════════════

/**
 * Purpose: Create and save a new task
 * Parameters:
 *   - req.body.name: task name from frontend
 * Returns: Newly created task object
 * 
 * Example: POST /api/tasks with { name: "Buy milk" }
 * Response: { success: true, data: { _id: "123", name: "Buy milk", ... } }
 */

exports.createTask = async (req, res) => {
  try {
    // LINE 1: Extract task name from request body
    // req.body = data sent by client (JSON format)
    const { name } = req.body;

    // LINE 2: Validate input (don't save empty tasks)
    if (!name || name.trim() === '') {
      return res.status(400).json({  // 400 = Bad Request
        success: false,
        message: 'Task name is required and cannot be empty'
      });
    }

    // LINE 3: Create new task object (not saved yet)
    // new Task() creates instance based on schema
    const newTask = new Task({
      name: name.trim(),             // Remove extra spaces
      completed: false               // New tasks are incomplete
    });

    // LINE 4: Save to database
    // await = wait for MongoDB to save and return
    await newTask.save();

    // LINE 5: Send response (201 = Created)
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: newTask
    });

  } catch (error) {
    console.error('Error in createTask:', error);

    res.status(500).json({
      success: false,
      message: 'Error creating task',
      error: error.message
    });
  }
};

// ═══════════════════════════════════════════════════════════════════
//  FUNCTION 3: UPDATE TASK
// ═══════════════════════════════════════════════════════════════════

/**
 * Purpose: Update task (mark complete or edit name)
 * Parameters:
 *   - req.params.id: which task to update (from URL)
 *   - req.body: what fields to update
 * Returns: Updated task object
 * 
 * Example: PUT /api/tasks/123 with { completed: true }
 * Response: { success: true, data: { _id: "123", completed: true, ... } }
 */

exports.updateTask = async (req, res) => {
  try {
    // LINE 1: Get task ID from URL parameter
    // /api/tasks/:id → req.params.id contains the ID
    const { id } = req.params;

    // LINE 2: Get update data from request body
    const updates = req.body;

    // LINE 3: Validate ID format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      });
    }

    // LINE 4: Find task and update it
    // findByIdAndUpdate(id, changes, options)
    // { new: true } = return updated version (not old one)
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }  // runValidators = check schema rules
    );

    // LINE 5: Check if task exists
    if (!updatedTask) {
      return res.status(404).json({  // 404 = Not Found
        success: false,
        message: 'Task not found'
      });
    }

    // LINE 6: Send updated task
    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });

  } catch (error) {
    console.error('Error in updateTask:', error);

    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message
    });
  }
};

// ═══════════════════════════════════════════════════════════════════
//  FUNCTION 4: DELETE TASK
// ═══════════════════════════════════════════════════════════════════

/**
 * Purpose: Delete a task
 * Parameters:
 *   - req.params.id: which task to delete
 * Returns: Deleted task object (confirmation)
 * 
 * Example: DELETE /api/tasks/123
 * Response: { success: true, message: "Task deleted", data: {...} }
 */

exports.deleteTask = async (req, res) => {
  try {
    // LINE 1: Get task ID from URL
    const { id } = req.params;

    // LINE 2: Validate ID format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      });
    }

    // LINE 3: Find task and delete it in database
    // Returns the deleted document (for confirmation)
    const deletedTask = await Task.findByIdAndDelete(id);

    // LINE 4: Check if task existed before deletion
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // LINE 5: Send confirmation response
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: deletedTask
    });

  } catch (error) {
    console.error('Error in deleteTask:', error);

    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message
    });
  }
};

/**
 * DETAILED LINE-BY-LINE EXPLANATION
 * ═════════════════════════════════
 * 
 * What is try...catch?
 * ────────────────────
 * try = Attempt this code
 * If it works, continue normally
 * If it fails, jump to catch block
 * 
 * Why use it?
 * If database query fails (network error, invalid data, etc),
 * we catch it and send error response instead of crashing server
 * 
 * What is async?
 * ──────────────
 * async = This function uses await (wait for database)
 * Without async, you can't use await
 * 
 * What does await do?
 * ───────────────────
 * await = Pause here, wait for promise to resolve
 * const tasks = await Task.find();
 * ↑ Waits for MongoDB to respond before continuing
 * 
 * What is req?
 * ───────────
 * Incoming request from client
 * Contains:
 * - req.params = URL variables (/tasks/:id → req.params.id)
 * - req.body = JSON data sent in request body
 * - req.headers = HTTP headers
 * - req.query = Query strings (?filter=complete)
 * 
 * What is res?
 * ───────────
 * Outgoing response to send back to client
 * Contains methods:
 * - res.json() = Send JSON response
 * - res.status(200) = Set HTTP status code
 * - res.send() = Send text response
 * 
 * What are status codes?
 * ──────────────────────
 * 200 = OK (successful GET/PUT/DELETE)
 * 201 = Created (successful POST, new resource made)
 * 400 = Bad Request (client sent invalid data)
 * 404 = Not Found (resource doesn't exist)
 * 500 = Server Error (something broke on our end)
 * 
 * What is const { id } = req.params?
 * ───────────────────────────────────
 * Destructuring assignment
 * Instead of: const id = req.params.id;
 * We write: const { id } = req.params;
 * Same thing, cleaner syntax
 * 
 * What does .trim() do?
 * ────────────────────
 * Removes spaces from start and end
 * "  hello world  ".trim() = "hello world"
 * 
 * What does Task.find() do?
 * ─────────────────────────
 * MongoDB query: Get ALL documents from tasks collection
 * Returns: Array of all tasks
 * 
 * What does Task.findByIdAndUpdate() do?
 * ───────────────────────────────────────
 * Finds task by _id, updates fields, returns it
 * { new: true } = return updated version
 * { new: false } = return old version (default)
 * 
 * What does Task.findByIdAndDelete() do?
 * ───────────────────────────────────────
 * Finds task by _id, deletes it, returns deleted document
 * Useful for confirmation in response
 */

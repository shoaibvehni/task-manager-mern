/**
 * TASK ROUTES
 * Purpose: Map URLs to controller functions
 * 
 * This file says:
 * "When client sends GET /tasks, call this controller function"
 * "When client sends POST /tasks, call that controller function"
 * etc.
 */

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// ═══════════════════════════════════════════════════════════════════
//  API ENDPOINTS
// ═══════════════════════════════════════════════════════════════════

/**
 * GET /api/tasks
 * 
 * Purpose: Fetch all tasks
 * Method: GET (just retrieve data, don't change anything)
 * 
 * Example:
 * Client: GET http://localhost:5000/api/tasks
 * Response: { success: true, data: [...all tasks...] }
 */
router.get('/', taskController.getAllTasks);
//      ↑                                    ↑
//   Method                          Which controller function to call


/**
 * POST /api/tasks
 * 
 * Purpose: Create a new task
 * Method: POST (sending data to create something)
 * Body: { name: "Task name" }
 * 
 * Example:
 * Client: POST http://localhost:5000/api/tasks
 *         Body: { "name": "Buy groceries" }
 * Response: { success: true, data: { _id: "123", name: "Buy groceries", ... } }
 */
router.post('/', taskController.createTask);


/**
 * PUT /api/tasks/:id
 * 
 * Purpose: Update a specific task
 * Method: PUT (modifying existing data)
 * URL Parameter: :id = which task to update
 * Body: { completed: true } or { name: "New name" }
 * 
 * Example:
 * Client: PUT http://localhost:5000/api/tasks/507f1f77bcf86cd799439011
 *         Body: { "completed": true }
 * Response: { success: true, data: { _id: "...", completed: true, ... } }
 */
router.put('/:id', taskController.updateTask);
//      ↑
//   :id is a URL variable (can be any value)
//   Accessible in controller as req.params.id


/**
 * DELETE /api/tasks/:id
 * 
 * Purpose: Delete a specific task
 * Method: DELETE (removing data)
 * URL Parameter: :id = which task to delete
 * 
 * Example:
 * Client: DELETE http://localhost:5000/api/tasks/507f1f77bcf86cd799439011
 * Response: { success: true, message: "Task deleted", data: {...deleted task...} }
 */
router.delete('/:id', taskController.deleteTask);


// Export router so server.js can use it
module.exports = router;

/**
 * DETAILED EXPLANATION
 * ════════════════════
 * 
 * What is express.Router()?
 * ─────────────────────────
 * Creates a router object for grouping related routes
 * Think of it like a "folder" for all task-related routes
 * 
 * Why separate router module?
 * ────────────────────────────
 * Keeps code organized
 * In server.js: app.use('/api/tasks', taskRoutes);
 * This means router handles all /api/tasks/* requests
 * 
 * What does router.get() do?
 * ──────────────────────────
 * Listens for GET requests on that path
 * When matched, calls the controller function
 * 
 * What is :id?
 * ────────────
 * Dynamic URL parameter
 * /tasks/123 → req.params.id = "123"
 * /tasks/abc → req.params.id = "abc"
 * Can be any value
 * 
 * Flow example: User clicks "Delete Task"
 * ─────────────────────────────────────
 * 1. Browser sends: DELETE /api/tasks/123
 * 2. Express matches: router.delete('/:id', ...)
 * 3. req.params.id = "123"
 * 4. Calls: taskController.deleteTask(req, res)
 * 5. Controller deletes from database
 * 6. Sends response back
 * 
 * Why not put everything in server.js?
 * ────────────────────────────────────
 * server.js would become huge with hundreds of routes
 * By separating:
 * - server.js = just starts server
 * - taskRoutes.js = all /api/tasks routes
 * - userRoutes.js = all /api/users routes (future feature)
 * - etc.
 * 
 * Each file has single responsibility = easier to maintain
 */

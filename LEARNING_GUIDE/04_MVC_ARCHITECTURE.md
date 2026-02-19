# Phase 1.4: MVC Architecture (Professional Code Organization)

## 📚 Concept 1: What is MVC?

### Explanation
**MVC** = **M**odel **V**iew **C**ontroller
A **pattern** to organize code into 3 parts:

| Part | Responsibility | File Location |
|------|-----------------|----------------|
| **Model** | Data structure & database | `models/Task.js` |
| **View** | What user sees | `frontend/components` |
| **Controller** | Logic & processing | `controllers/taskController.js` |

### Why MVC?
- **Separation of Concerns** (each file has one job)
- **Reusable** (models & controllers can be reused)
- **Testable** (easy to test each part)
- **Scalable** (add features without breaking everything)
- **Professional** (industry standard)

### Simple Analogy: Restaurant

```
MODEL = Recipe (ingredients, instructions)
  └─ Defines what a dish is

CONTROLLER = Chef (reads recipe, makes the dish)
  └─ Processes orders, combines ingredients

VIEW = Plate & Presentation (what customer sees)
  └─ Beautiful presentation to customer
```

---

## 📚 Concept 2: Model Layer

### Explanation
**Model** = Defines **what data looks like** and **how to work with it**

### What It Contains
- Database Schema (structure)
- Data validation
- Queries (find, update, delete)

### Code Example

```javascript
// models/Task.js
const mongoose = require('mongoose');

// Step 1: Define what a Task looks like
const taskSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Task name is required'],
    trim: true,                    // Remove extra spaces
    maxlength: [100, 'Max 100 characters']
  },
  completed: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Step 2: Create model (for database operations)
const Task = mongoose.model('Task', taskSchema);

// Step 3: Export
module.exports = Task;
```

### Line-by-Line Explanation

```javascript
const taskSchema = new mongoose.Schema({ ... })
```
- Creates blueprint of Task data
- Defines fields: name (required string), completed (boolean), createdAt (date)

```javascript
const Task = mongoose.model('Task', taskSchema);
```
- Connects schema to database collection named 'tasks'
- Now we can use: Task.find(), Task.create(), etc.

```javascript
module.exports = Task;
```
- Export so other files can import and use this model

---

## 📚 Concept 3: Controller Layer

### Explanation
**Controller** = The **logic** that processes requests
- Receives request from route
- Calls model methods
- Returns response

### What It Contains
- Business logic (core app functionality)
- Database queries (using Model)
- Response handling
- Error handling

### Code Example

```javascript
// controllers/taskController.js

// Line 1: Import the Model
const Task = require('../models/Task');

// FUNCTION 1: Get all tasks
// PURPOSE: Fetch all tasks from database
// PARAMETERS: None needed
// RETURNS: Array of tasks
// EXAMPLE: const tasks = await taskController.getAllTasks();

exports.getAllTasks = async (req, res) => {
  try {                                    // Line 2: Start error handling
    const tasks = await Task.find();       // Line 3: Query database
    res.status(200).json({                 // Line 4: Send response
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {                        // Line 5: Catch any errors
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// FUNCTION 2: Create a new task
// PURPOSE: Save new task to database
// PARAMETERS: taskName (from req.body.name)
// RETURNS: Created task object
// EXAMPLE: const newTask = await taskController.createTask(req, res);

exports.createTask = async (req, res) => {
  try {
    const { name } = req.body;            // Line 1: Get name from request
    
    // Line 2: Validate input
    if (!name || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Task name is required'
      });
    }
    
    // Line 3: Create new task
    const newTask = new Task({
      name: name.trim(),
      completed: false
    });
    
    // Line 4: Save to database
    await newTask.save();
    
    // Line 5: Send back created task
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: newTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// FUNCTION 3: Update a task
// PURPOSE: Mark task as complete/incomplete or edit name
// PARAMETERS: taskId (from url), updates (from req.body)
// RETURNS: Updated task object

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;            // Line 1: Get ID from URL
    const updates = req.body;             // Line 2: Get updates from body
    
    // Line 3: Find and update
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      updates,
      { new: true }                       // new: true means return updated task
    );
    
    // Line 4: Check if task exists
    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    // Line 5: Send response
    res.status(200).json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// FUNCTION 4: Delete a task
// PURPOSE: Remove task from database
// PARAMETERS: taskId (from url)
// RETURNS: Success message

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;            // Line 1: Get ID from URL
    
    // Line 2: Find and delete
    const deletedTask = await Task.findByIdAndDelete(id);
    
    // Line 3: Check if task existed
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    // Line 4: Send success response
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: deletedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

### Key Points

**Line: `const Task = require('../models/Task');`**
- Import model to use database methods

**Line: `async` function**
- Async because database queries take time

**Line: `try...catch`**
- Try = attempt operation
- Catch = if error happens, handle gracefully

**Line: `await Task.find()`**
- Wait for database to return data

**Line: `res.status(200).json({...})`**
- Send response with status code + JSON data

---

## 📚 Concept 4: Route Layer

### Explanation
**Route** = **Connects URL** to **Controller function**

Maps:
- GET /api/tasks → Controller.getAllTasks
- POST /api/tasks → Controller.createTask
- PUT /api/tasks/:id → Controller.updateTask
- DELETE /api/tasks/:id → Controller.deleteTask

### Code Example

```javascript
// routes/taskRoutes.js

// Line 1: Load Express and Controller
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Line 2: Define routes (URL → Controller)
// GET /api/tasks → Get all tasks
router.get('/', taskController.getAllTasks);

// POST /api/tasks → Create new task
router.post('/', taskController.createTask);

// PUT /api/tasks/:id → Update task
router.put('/:id', taskController.updateTask);

// DELETE /api/tasks/:id → Delete task
router.delete('/:id', taskController.deleteTask);

// Line 3: Export routes
module.exports = router;
```

### Usage in server.js

```javascript
// server.js
const taskRoutes = require('./routes/taskRoutes');

// Use routes at /api/tasks path
app.use('/api/tasks', taskRoutes);

// Now:
// GET /api/tasks calls taskController.getAllTasks
// POST /api/tasks calls taskController.createTask
// etc.
```

---

## 📚 Concept 5: Complete Request Flow (MVC)

### Example: User clicks "Create Task"

```
1. Frontend (React)
   └─ User types "Buy milk", clicks Add
   └─ Sends: POST /api/tasks with { name: "Buy milk" }
      ↓
   
2. Route Layer (routes/taskRoutes.js)
   └─ Route matches: POST /api/tasks
   └─ Calls: taskController.createTask
      ↓
   
3. Controller Layer (controllers/taskController.js)
   └─ Receives request (req.body.name = "Buy milk")
   └─ Validates input (is name empty?)
   └─ Calls: Task.create({ name: "Buy milk" })
      ↓
   
4. Model Layer (models/Task.js)
   └─ Validates against schema
   └─ Saves to MongoDB
   └─ Returns: { _id: "123", name: "Buy milk", completed: false, ... }
      ↓
   
5. Controller Response
   └─ Receives saved task from model
   └─ Sends back: { success: true, data: { _id: "123", ... } }
      ↓
   
6. Frontend (React)
   └─ Receives response
   └─ Updates state (adds task to list)
   └─ Re-renders UI (new task appears on screen)
```

---

## Folder Structure Visual

```
backend/
├── models/
│   └── Task.js          (← WHAT data looks like)
│
├── controllers/
│   └── taskController.js (← HOW to process data)
│
├── routes/
│   └── taskRoutes.js    (← WHICH controller to call)
│
└── server.js            (← USE the routes)
```

### File Dependencies
```
server.js
  ↓ imports
taskRoutes.js
  ↓ imports
taskController.js
  ↓ imports
Task.js (Model)
```

---

## Summary

| Layer | Responsibility | File | Methods |
|-------|-----------------|------|---------|
| **Model** | Data structure | `models/Task.js` | Schema, validation |
| **Controller** | Business logic | `controllers/taskController.js` | getAll, create, update, delete |
| **Route** | URL mapping | `routes/taskRoutes.js` | GET /api/tasks, POST, etc |

---

## Next: We'll implement all these files! 🚀

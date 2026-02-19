# Phase 1.1: Node.js Fundamentals

## 📚 Concept 1: What is Node.js?

### Explanation
**Node.js** = JavaScript running on **server** (not in browser)

### Why Use It?
- JavaScript everywhere (backend + frontend = same language)
- Fast & efficient (non-blocking I/O)
- Great for APIs & real-time apps
- Huge package ecosystem (npm)

### Simple Example
```javascript
// Browser JavaScript
console.log("Hello from browser");  // Runs when page loads

// Node.js JavaScript - same syntax, different context!
console.log("Hello from server");   // Runs when you start server
```

---

## 📚 Concept 2: Modules (require/export)

### Explanation
**Modules** = Reusable code blocks. You can:
- Create a file with your code
- Export it (share with other files)
- Import it (require in other files)

### Why Use It?
- Don't repeat code
- Organize large projects
- Keep code clean

### Simple Example
```javascript
// mathUtils.js (PROVIDE A FUNCTION)
function add(a, b) {
  return a + b;
}
module.exports = add;  // Share this function

// app.js (USE THE FUNCTION)
const add = require('./mathUtils');  // Import the function
console.log(add(5, 3));  // Output: 8
```

### Flow
```
mathUtils.js exports add()
    ↓
app.js imports it with require()
    ↓
app.js now can use add() function
```

### Code Example for Our Project
```javascript
// models/Task.js (EXPORT the model)
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  name: String,
  completed: Boolean
});

module.exports = mongoose.model('Task', taskSchema);

// controllers/taskController.js (IMPORT and USE)
const Task = require('../models/Task');  // Line 1: Load the Task model

async function getAllTasks() {           // Line 2: Define function
  const tasks = await Task.find();       // Line 3: Query database for all tasks
  return tasks;                          // Line 4: Return the array
}

module.exports = getAllTasks;
```

### Line-by-Line Explanation
**Line 1**: `const Task = require('../models/Task');`
- `require()` = Load the module from that file path
- `../models/Task` = Go up one folder, then into models folder, load Task.js
- Store it in `Task` variable

**Line 2**: `async function getAllTasks() {`
- `async` = This function will use await (must wait for database)
- Function name = `getAllTasks`

**Line 3**: `const tasks = await Task.find();`
- `Task.find()` = MongoDB query to get ALL tasks
- `await` = Wait for database to respond before continuing
- Store result in `tasks` array

**Line 4**: `return tasks;`
- Send back the array of tasks to whoever called this function

---

## 📚 Concept 3: npm (Node Package Manager)

### Explanation
**npm** = Market for code packages. You can:
- Install others' code: `npm install express`
- Publish your own code: `npm publish`
- Track versions in `package.json`

### Why Use It?
- Don't write everything from scratch
- Manage dependencies easily
- Share code with world

### Simple Example
```
npm install express
↓
Downloads Express framework
↓
Saves to node_modules folder
↓
Adds to package.json
↓
You can use it: const express = require('express');
```

### Our Project's package.json
```json
{
  "name": "backend",
  "version": "1.0.0",
  "dependencies": {
    "express": "^5.2.1",        // Web framework
    "mongoose": "^9.2.1",       // MongoDB library
    "dotenv": "^17.3.1"         // Load environment variables
  }
}
```

When you run `npm install`, it downloads all these packages.

---

## 📚 Concept 4: Async/Await (Handling Database Delays)

### Explanation
**The Problem**: Database queries take time. We can't just wait (blocks everything).
**The Solution**: `async/await` = Wait for one thing, do other things meanwhile

### Why Use It?
- Database operations are slow (network requests)
- Don't freeze the entire server
- Clean, readable code

### Simple Example
```javascript
// WITHOUT async/await (❌ Bad)
const tasks = Task.find();  // Database hasn't responded yet!
console.log(tasks);         // Prints: Promise { <pending> }

// WITH async/await (✅ Good)
async function getTasks() {
  const tasks = await Task.find();  // Wait for database
  console.log(tasks);               // Now it has the actual data!
}
```

### Real-World Analogy
```
❌ Without await: 
You order food but check the bag immediately (it's not ready)

✅ With await:
You order food, then WAIT for it to be ready, THEN check the bag
```

### Code Breakdown
```javascript
// Line 1: Mark this function as async
async function createTask(taskName) {
  // Line 2: Create task object
  const taskData = {
    name: taskName,
    completed: false
  };
  
  // Line 3: Save to database, WAIT for response
  const savedTask = await Task.create(taskData);
  // ⏳ Server pauses here until database responds
  
  // Line 4: Only runs after database saves successfully
  return savedTask;
}

// Line 5: Call the async function
const newTask = await createTask("Buy milk");
// ⏳ Waits for createTask to finish
console.log(newTask);  // Now we have the data!
```

### Line-by-Line Explanation
**Line 1**: `async function createTask(taskName) {`
- `async` tells JavaScript: "This function will use await in it"
- Without `async`, you can't use `await`

**Line 3**: `const savedTask = await Task.create(taskData);`
- `Task.create(taskData)` sends request to MongoDB
- `await` = Stop here, wait for database response
- Once saved, store result in `savedTask`

**Line 5**: `const newTask = await createTask("Buy milk");`
- Call the async function
- `await` = Wait for it to complete
- Store returned task in `newTask`

---

## ✅ Summary

| Concept | What It Does | Example |
|---------|-------------|---------|
| **Modules** | Organize & reuse code | `require('./file.js')` |
| **npm** | Install packages | `npm install express` |
| **async/await** | Handle delays (database) | `await Task.find()` |

---

## 🎯 What You Learned
1. ✅ Node.js is JavaScript on server
2. ✅ Modules share code between files
3. ✅ npm installs third-party packages
4. ✅ async/await prevents blocking when waiting for database

---

## Next: Read `01.2_EXPRESS_BASICS.md`

# Phase 1.2: Express Server & Routing

## 📚 Concept 1: What is Express?

### Explanation
**Express** = Framework that makes creating web servers easy

### Why Use It?
- Handle **HTTP requests** (GET, POST, PUT, DELETE)
- **Route** requests to correct handlers
- Built-in **middleware** support
- Send **JSON responses**

### Simple Example
```javascript
// WITHOUT Express (❌ Way too complicated)
const http = require('http');
const server = http.createServer((req, res) => {
  if (req.url === '/tasks' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ tasks: [] }));
  }
});

// WITH Express (✅ Much cleaner)
const express = require('express');
const app = express();

app.get('/tasks', (req, res) => {
  res.json({ tasks: [] });
});
```

---

## 📚 Concept 2: HTTP Methods (GET, POST, PUT, DELETE)

### Explanation
These are **actions** you can perform on data:

| Method | Meaning | Example |
|--------|---------|---------|
| **GET** | Fetch data | Get all tasks |
| **POST** | Create data | Add new task |
| **PUT** | Update data | Edit task name |
| **DELETE** | Remove data | Delete task |

### Why Use Each?
- **GET**: Only fetch, don't change anything
- **POST**: Create new records
- **PUT**: Update existing records
- **DELETE**: Remove records

### Simple Examples
```javascript
// GET: Fetch all tasks
app.get('/tasks', (req, res) => {
  res.json({ tasks: [...] });  // Send back all tasks
});

// POST: Create a new task
app.post('/tasks', (req, res) => {
  const newTask = { name: req.body.name };
  res.json({ success: true, data: newTask });  // Send back created task
});

// PUT: Update a task
app.put('/tasks/:id', (req, res) => {
  // Update task with id = req.params.id
  res.json({ success: true, data: updatedTask });
});

// DELETE: Remove a task
app.delete('/tasks/:id', (req, res) => {
  // Delete task with id = req.params.id
  res.json({ success: true, message: 'Task deleted' });
});
```

---

## 📚 Concept 3: Routing (URL Paths)

### Explanation
**Routing** = Map URLs to code that handles them

### Why Use It?
- `/tasks` = Different from `/users`
- `/tasks/123` = Get specific task (id=123)
- Organize code by feature

### Simple Example
```javascript
// Route 1: Get all tasks
app.get('/tasks', getAll);
     ↑       ↑
   METHOD   URL
   
// Route 2: Get one task by ID
app.get('/tasks/:id', getOne);
                  ↑
          Variable part (id can be anything)
          
// Route 3: Create a task
app.post('/tasks', create);

// Route 4: Update a task
app.put('/tasks/:id', update);

// Route 5: Delete a task
app.delete('/tasks/:id', delete);
```

### How URL Variables Work
```javascript
app.get('/tasks/:id', (req, res) => {
  console.log(req.params.id);  // Value from URL
});

// Client requests: /tasks/123
// req.params.id = "123"

// Client requests: /tasks/999
// req.params.id = "999"
```

---

## 📚 Concept 4: req, res, next (Request-Response)

### Explanation
Every route handler gets **3 parameters**:

```javascript
app.get('/route', (req, res, next) => {
                   ↑    ↑    ↑
                   |    |    └─ Continue to next middleware
                   |    └────── Send response back
                   └─────────── Incoming request data
});
```

### req (Request)
**Contains data from client**
```javascript
req.params.id     // URL variable: /tasks/:id
req.query.name    // Query string: /tasks?name=test
req.body          // POST data sent by client
req.headers       // HTTP headers (authorization, etc.)
```

### res (Response)
**Send data back to client**
```javascript
res.json({ data })           // Send JSON
res.status(200).json({...})  // Send with status code
res.send('text')             // Send plain text
```

### Common Status Codes
```javascript
200 = OK (Success)
201 = Created (POST successful)
400 = Bad Request (Invalid input)
404 = Not Found (Route doesn't exist)
500 = Server Error
```

---

## 🔨 Concept 5: Middleware (Pre-Processing)

### Explanation
**Middleware** = Function that runs BEFORE your route handler
- Process data first
- Check permissions
- log information
- Transform data

### Why Use It?
- Don't repeat code in every route
- Centralize common tasks

### Simple Example
```javascript
// Middleware: Parse incoming JSON
app.use(express.json());
// ↑ Now req.body automatically contains parsed JSON

// Middleware: Log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);  // Print request
  next();  // Continue to next handler
});

// Now your route handlers automatically use these
app.post('/tasks', (req, res) => {
  // req.body is already parsed JSON
  console.log(req.body);  // Already logged by middleware
});
```

### Flow with Middleware
```
Client sends request
    ↓
express.json() middleware (parse JSON)
    ↓
Logging middleware (print request)
    ↓
Route handler (your code)
    ↓
Send response
```

---

## 🎨 Server Flow Diagram

```
       Client sends GET /tasks
            ↓
     Express receives request
            ↓
     Match against routes
            ↓
     Run matching handler
            ↓
     Handler processes request
            ↓
     Send response back to client
            ↓
     Client receives response
```

---

## Summary Table

| Concept | Purpose | Example |
|---------|---------|---------|
| **GET** | Fetch data | `app.get('/tasks', ...)` |
| **POST** | Create data | `app.post('/tasks', ...)` |
| **PUT** | Update data | `app.put('/tasks/:id', ...)` |
| **DELETE** | Remove data | `app.delete('/tasks/:id', ...)` |
| **req** | Incoming data | `req.params.id`, `req.body` |
| **res** | Send response | `res.json({...})` |
| **Middleware** | Pre-processing | `app.use(express.json())` |

---

## Next: Read `01.3_MONGODB_MONGOOSE.md`

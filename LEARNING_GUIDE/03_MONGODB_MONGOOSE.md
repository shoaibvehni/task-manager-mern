# Phase 1.3: MongoDB & Mongoose

## 📚 Concept 1: What is MongoDB?

### Explanation
**MongoDB** = NoSQL **database** that stores data in **JSON-like format**

### Comparison: SQL vs NoSQL

**SQL Database** (like MySQL)
```
Tables with fixed columns
User Table:
┌─────┬──────────┬──────────┐
│ id  │ name     │ email    │
├─────┼──────────┼──────────┤
│ 1   │ Shoaib   │ s@a.com  │
│ 2   │ Ahmed    │ a@a.com  │
└─────┴──────────┴──────────┘
```

**NoSQL/MongoDB** (Flexible JSON)
```
Collections with flexible documents
{
  "_id": "1",
  "name": "Shoaib",
  "email": "s@a.com",
  "age": 25           // Extra field, no problem!
}

{
  "_id": "2",
  "name": "Ahmed",
  "email": "a@a.com",
  "phone": "123456"   // Different fields!
}
```

### Why MongoDB?
- Flexible (add fields anytime)
- JavaScript-friendly (JSON format)
- Scales easily
- Great for prototyping

---

## 📚 Concept 2: What is Mongoose?

### Explanation
**Mongoose** = Helper library that makes MongoDB easier
- Define **data structure** (Schema)
- Validate **data** (email must be valid)
- **Save/Load** data from MongoDB
- **Query** data (find, filter)

### Why Use It?
- MongoDB alone is like raw JavaScript
- Mongoose adds structure (like TypeScript does)
- Built-in validation
- Easier queries

### Simple Comparison
```javascript
// Raw MongoDB (Low-level)
db.collection('tasks').insertOne({
  name: 'Buy milk',
  completed: false,
  createdAt: new Date()
});

// Mongoose (High-level, easier!)
const task = new Task({
  name: 'Buy milk',
  completed: false
});
await task.save();
```

---

## 📚 Concept 3: MongoDB Connection

### Explanation
Before you can save/load data, must **connect to MongoDB**

### Setup Steps
1. Have MongoDB running (local or cloud)
2. Create connection string: `mongodb://localhost:27017/taskdb`
3. Connect in code using Mongoose
4. Ready to use!

### Simple Example
```javascript
// connection.js

// Line 1: Load Mongoose
const mongoose = require('mongoose');

// Line 2: Connection string (URL to database)
const MONGO_URI = 'mongodb://localhost:27017/taskdb';
//                             ↑                   ↑
//                        localhost          database name

// Line 3: Connect to database
mongoose.connect(MONGO_URI)
  .then(() => console.log('Database connected!'))
  .catch(err => console.log('Connection failed:', err));
```

### What Each Part Does

**Line 1**: `const mongoose = require('mongoose');`
- Load the Mongoose package

**Line 2**: `const MONGO_URI = 'mongodb://localhost:27017/taskdb';`
- Connection string is the address of database
- `mongodb://` = MongoDB protocol
- `localhost:27017` = Server address & port
- `taskdb` = Database name

**Line 3**: `.connect(MONGO_URI)`
- Try to connect to MongoDB
- `.then()` = When successful
- `.catch()` = When it fails

---

## 📚 Concept 4: Schema (Data Structure)

### Explanation
**Schema** = Blueprint for how your data looks in database
- Define field **names** (what data do we store?)
- Define field **types** (string, number, boolean?)
- Define field **rules** (required? validate?)

### Why Create It?
- Database knows expected format
- Validation happens automatically
- Prevent bad data from saving

### Simple Example

```javascript
// models/Task.js

// Step 1: Load Mongoose
const mongoose = require('mongoose');

// Step 2: Define schema (structure)
const taskSchema = new mongoose.Schema({
  name: {
    type: String,           // Must be text
    required: true          // Must provide a name
  },
  completed: {
    type: Boolean,          // Must be true/false
    default: false          // Default value is false
  },
  createdAt: {
    type: Date,             // Must be a date
    default: Date.now       // Auto-set to current time
  }
});

// Step 3: Create model from schema
const Task = mongoose.model('Task', taskSchema);

// Step 4: Export to use in other files
module.exports = Task;
```

### Line-by-Line Breakdown

**Lines 2-15**: Schema definition
```javascript
const taskSchema = new mongoose.Schema({
  name: {
    type: String,           // Field type = text
    required: true          // Error if empty
  }
})
```

**Line 18**: Create model
```javascript
const Task = mongoose.model('Task', taskSchema);
// 'Task' = Model name (database will create 'tasks' collection)
// taskSchema = The structure we defined
```

### Data Validation Example
```javascript
// ✅ Correct - will save successfully
const task1 = new Task({
  name: "Buy milk",
  completed: false
});

// ❌ Wrong - missing name (required!)
const task2 = new Task({
  completed: false
});
// Error: Task validation failed: name: Path `name` is required.

// ❌ Wrong - name must be string, not number
const task3 = new Task({
  name: 123
});
// Error: Cast to String failed for value "123"
```

---

## 📚 Concept 5: CRUD Operations (Save, Find, Update, Delete)

### Explanation
**CRUD** = The 4 basic database operations

| Operation | Command | Purpose |
|-----------|---------|---------|
| **Create** | `save()` | Add new record |
| **Read** | `find()` | Get records |
| **Update** | `updateOne()` | Modify record |
| **Delete** | `deleteOne()` | Remove record |

### Code Examples

```javascript
const Task = require('./models/Task');

// 1️⃣ CREATE: Save new task
const newTask = new Task({
  name: "Buy groceries",
  completed: false
});
await newTask.save();
// Returns: { _id: "123", name: "Buy groceries", completed: false, createdAt: "..." }

// 2️⃣ READ: Get all tasks
const allTasks = await Task.find();
// Returns array of all tasks

// 3️⃣ READ: Get one task by ID
const oneTask = await Task.findById("123");
// Returns single task with _id = "123"

// 4️⃣ UPDATE: Change a task
await Task.updateOne(
  { _id: "123" },           // Find this task
  { completed: true }       // Change to this
);

// 5️⃣ DELETE: Remove a task
await Task.deleteOne({ _id: "123" });
```

### Real-World Analogy
```
CREATE = Write new entry in a notebook
READ = Look up entry in notebook
UPDATE = Erase and rewrite entry
DELETE = Tear out page from notebook
```

---

## 🔁 Data Flow: Saving a Task

```
1. Client sends POST /api/tasks with { name: "Buy milk" }
   ↓
2. Controller creates: new Task({ name: "Buy milk" })
   ↓
3. Mongoose validates against schema
   ✅ name is string ✓
   ✅ name is provided ✓
   ↓
4. MongoDB saves to database
   ↓
5. Returns saved document with _id and timestamp
   ↓
6. Send back to client as response
```

---

## Summary

| Concept | What It Does | Example |
|---------|------------|---------|
| **Connection** | Link to database | `mongoose.connect(URI)` |
| **Schema** | Define data structure | `new mongoose.Schema({...})` |
| **Model** | Use schema as database | `mongoose.model('Task', schema)` |
| **CREATE** | Save new data | `task.save()` |
| **READ** | Fetch data | `Task.find()` |
| **UPDATE** | Change data | `Task.updateOne({...})` |
| **DELETE** | Remove data | `Task.deleteOne({...})` |

---

## Next: Read `03_MVC_ARCHITECTURE.md`

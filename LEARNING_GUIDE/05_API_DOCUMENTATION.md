# API Documentation - Task Management API

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### 1. GET /tasks - Get All Tasks

**Purpose**: Fetch all tasks from database

**Method**: GET

**URL**: `http://localhost:5000/api/tasks`

**Request**:
```javascript
// No body needed for GET
```

**Response** (Success - 200):
```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Buy milk",
      "completed": false,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Do homework",
      "completed": true,
      "createdAt": "2024-01-15T10:31:00Z",
      "updatedAt": "2024-01-15T11:00:00Z"
    }
  ]
}
```

**Response** (Error - 500):
```json
{
  "success": false,
  "message": "Error fetching tasks",
  "error": "Database connection failed"
}
```

---

### 2. POST /tasks - Create New Task

**Purpose**: Create a new task

**Method**: POST

**URL**: `http://localhost:5000/api/tasks`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Buy groceries"
}
```

**Response** (Success - 201):
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Buy groceries",
    "completed": false,
    "createdAt": "2024-01-15T12:00:00Z",
    "updatedAt": "2024-01-15T12:00:00Z"
  }
}
```

**Response** (Error - 400 - Empty name):
```json
{
  "success": false,
  "message": "Task name is required and cannot be empty"
}
```

**Response** (Error - 500):
```json
{
  "success": false,
  "message": "Error creating task",
  "error": "Validation failed"
}
```

---

### 3. PUT /tasks/:id - Update Task

**Purpose**: Update an existing task (mark as complete, edit name)

**Method**: PUT

**URL**: `http://localhost:5000/api/tasks/{taskId}`

**URL Parameter**:
```
{taskId} = Task's MongoDB ID (example: 507f1f77bcf86cd799439011)
```

**Request Headers**:
```
Content-Type: application/json
```

**Request Body** (Mark as complete):
```json
{
  "completed": true
}
```

**Request Body** (Change name):
```json
{
  "name": "Buy milk and bread"
}
```

**Request Body** (Update both):
```json
{
  "name": "Buy milk and bread",
  "completed": true
}
```

**Response** (Success - 200):
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Buy milk and bread",
    "completed": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T12:30:00Z"
  }
}
```

**Response** (Error - 404 - Task not found):
```json
{
  "success": false,
  "message": "Task not found"
}
```

**Response** (Error - 400 - Invalid ID):
```json
{
  "success": false,
  "message": "Invalid task ID"
}
```

---

### 4. DELETE /tasks/:id - Delete Task

**Purpose**: Delete a task

**Method**: DELETE

**URL**: `http://localhost:5000/api/tasks/{taskId}`

**URL Parameter**:
```
{taskId} = Task's MongoDB ID
```

**Request**: (No body needed)

**Response** (Success - 200):
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Buy milk",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Response** (Error - 404 - Task not found):
```json
{
  "success": false,
  "message": "Task not found"
}
```

---

## Testing with cURL

### Get all tasks:
```bash
curl http://localhost:5000/api/tasks
```

### Create task:
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Buy milk\"}"
```

### Update task:
```bash
curl -X PUT http://localhost:5000/api/tasks/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d "{\"completed\": true}"
```

### Delete task:
```bash
curl -X DELETE http://localhost:5000/api/tasks/507f1f77bcf86cd799439011
```

---

## Testing with Postman

1. **Import Collection**: File → Import → Select this JSON
2. **Set Variables**: Collection Settings → Variable `baseUrl=http://localhost:5000/api`
3. **Run each endpoint**

---

## Error Codes Summary

| Code | Meaning | Cause |
|------|---------|-------|
| 200 | OK | Request successful (GET, PUT, DELETE) |
| 201 | Created | POST successful, new resource created |
| 400 | Bad Request | Invalid input, empty fields |
| 404 | Not Found | Task ID doesn't exist |
| 500 | Server Error | Database/server issue |

---

## Data Types

```javascript
_id: String (MongoDB ObjectID)
name: String (required, 1-100 characters)
completed: Boolean (true/false)
createdAt: Date (ISO 8601 format)
updatedAt: Date (ISO 8601 format)
```

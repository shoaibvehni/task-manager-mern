# Phase 2.3: Context API - Global State Management

## 📚 Concept 1: The Problem - Prop Drilling

### Explanation
**Prop Drilling** = Passing props through multiple levels of components

### The Problem
```
App (has tasks)
  ↓ passes tasks as prop
Parent Component
  ↓ passes tasks as prop
Child Component
  ↓ passes tasks as prop
GrandChild Component (finally uses tasks)
```

This gets messy with many levels!

### Code Example
```javascript
// App.js
function App() {
  const [tasks, setTasks] = useState([]);
  return <Parent tasks={tasks} setTasks={setTasks} />;
}

// Parent.js (doesn't use props, just passes to Child)
function Parent({ tasks, setTasks }) {
  return <Child tasks={tasks} setTasks={setTasks} />;
}

// Child.js (doesn't use props, just passes to GrandChild)
function Child({ tasks, setTasks }) {
  return <GrandChild tasks={tasks} setTasks={setTasks} />;
}

// GrandChild.js (finally uses the props!)
function GrandChild({ tasks, setTasks }) {
  return (
    <ul>
      {tasks.map(task => <li key={task.id}>{task.name}</li>)}
    </ul>
  );
}
```

**Problem**: Parent and Child don't even need `tasks`!

---

## 📚 Concept 2: Context API Solution

### Explanation
**Context** = Global state (available everywhere, don't need to pass as props)

### The Solution
```
App (creates Context Provider)
  ↓
TaskContext.Provider (makes tasks available)
  ↓
GrandChild (accesses tasks directly with useContext)
  ✅ No prop drilling!
```

---

## 📚 Concept 3: Creating Context

### Code Example

```javascript
// context/TaskContext.js

import { createContext, useState } from 'react';

// Step 1: Create the context
const TaskContext = createContext();

// Step 2: Create provider component
export function TaskProvider({ children }) {
  // Global state
  const [tasks, setTasks] = useState([]);
  
  // Value to share
  const value = {
    tasks,
    setTasks
  };
  
  // Step 3: Provide context to children
  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

// Step 4: Export context for useContext hook
export default TaskContext;
```

### Wrap Your App
```javascript
// App.js or index.js

import { TaskProvider } from './context/TaskContext';

export default function App() {
  return (
    <TaskProvider>
      <HomePage />
      <OtherPages />
      {/* All children now have access to TaskContext */}
    </TaskProvider>
  );
}
```

---

## 📚 Concept 4: Using Context (useContext Hook)

### Explanation
**useContext** = Hook to access global state from any component

### Code Example

```javascript
// components/TaskList.js

import { useContext } from 'react';
import TaskContext from '../context/TaskContext';

function TaskList() {
  // Line 1: Access global state
  const { tasks, setTasks } = useContext(TaskContext);
  //                                       ↑
  //                          Get context created earlier
  
  // Line 2: Use it like normal state
  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>{task.name}</li>
      ))}
    </ul>
  );
}

export default TaskList;
```

### Shorter With Custom Hook

```javascript
// hooks/useTask.js

import { useContext } from 'react';
import TaskContext from '../context/TaskContext';

export function useTask() {
  return useContext(TaskContext);
}

// Now use it shorter:
// components/TaskList.js

import { useTask } from '../hooks/useTask';

function TaskList() {
  const { tasks } = useTask();  // Much cleaner!
  return <div>{/* ... */}</div>;
}
```

---

## 📚 Concept 5: Complete Example - Task Manager

### Context File
```javascript
// context/TaskContext.js

import { createContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);
  
  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/tasks');
      const data = await response.json();
      setTasks(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  // Create task
  const createTask = async (taskName) => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: taskName })
      });
      const data = await response.json();
      setTasks([...tasks, data.data]);
      return data.data;
    } catch (err) {
      setError(err.message);
    }
  };
  
  // Update task
  const updateTask = async (taskId, updates) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const data = await response.json();
      setTasks(tasks.map(t => t._id === taskId ? data.data : t));
      return data.data;
    } catch (err) {
      setError(err.message);
    }
  };
  
  // Delete task
  const deleteTask = async (taskId) => {
    try {
      await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: 'DELETE'
      });
      setTasks(tasks.filter(t => t._id !== taskId));
    } catch (err) {
      setError(err.message);
    }
  };
  
  const value = {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    fetchTasks
  };
  
  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskContext;
```

### Custom Hook
```javascript
// hooks/useTask.js

import { useContext } from 'react';
import TaskContext from '../context/TaskContext';

export function useTask() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
}
```

### Using in Component
```javascript
// components/TaskList.js

import { useTask } from '../hooks/useTask';

function TaskList() {
  const { tasks, loading, error } = useTask();
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  
  return (
    <ul>
      {tasks.map(task => (
        <li key={task._id}>{task.name}</li>
      ))}
    </ul>
  );
}

// components/AddTask.js

import { useState } from 'react';
import { useTask } from '../hooks/useTask';

function AddTask() {
  const [input, setInput] = useState('');
  const { createTask } = useTask();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTask(input);
    setInput('');
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="New task..."
      />
      <button>Add</button>
    </form>
  );
}
```

---

## 📚 Concept 6: When to Use Context

### Good Use Cases
- ✅ Global theme (dark mode / light mode)
- ✅ User authentication
- ✅ Location data (used by many components)
- ✅ Language/localization
- ✅ Shared API functions

### NOT Good For
- ❌ Frequently changing data (use useState in component)
- ❌ Complex state logic (consider Redux later)
- ❌ Form data (just use component state)

---

## Summary

| Concept | Purpose | Example |
|---------|---------|---------|
| **Context** | Global state container | `createContext()` |
| **Provider** | Makes data available | `<TaskContext.Provider>` |
| **useContext** | Access global state | `useContext(TaskContext)` |
| **Custom Hook** | Cleaner access | `useTask()` instead of `useContext(TaskContext)` |

---

## Flow Diagram: Complete Request

```
User clicks "Add Task"
        ↓
AddTask component handleSubmit()
        ↓
Call createTask() from useTask()
        ↓
Send POST /api/tasks to backend
        ↓
Backend creates task in database
        ↓
Returns new task
        ↓
Update tasks state via setTasks()
        ↓
TaskContext updates
        ↓
All components using TaskContext re-render
        ↓
New task appears in UI
```

---

## Next: Implement all components! 🚀

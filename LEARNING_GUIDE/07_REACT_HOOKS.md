# Phase 2.2: React Hooks - useState & useEffect

## 📚 Concept 1: What is State?

### Explanation
**State** = Data that **changes** and **affects UI**

### State vs Props
| Props | State |
|-------|-------|
| Passed from parent → child | Owned by component itself |
| Read-only | Can be changed |
| Changes: parent re-renders child | Changes: component re-renders itself |

### Real Example
```javascript
// Props: Sent from parent
<TaskItem name="Buy milk" />

// State: Owned internally
const [completed, setCompleted] = useState(false);
// completed = current state value
// setCompleted = function to change state
// false = initial value
```

---

## 📚 Concept 2: useState Hook

### Explanation
**useState** = Hook that lets you add **state** to functional components

You get:
- Current value
- Function to change the value

### Simple Example
```javascript
import { useState } from 'react';

function Counter() {
  // Line 1: Create state for counter
  const [count, setCount] = useState(0);
  //      ↑      ↑                  ↑
  //   value   setter           initial
  
  // Line 2: Function to increase counter
  const handleClick = () => {
    setCount(count + 1);  // Update state
    // Component automatically re-renders!
  };
  
  // Line 3: Display state and button
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>
        Increase
      </button>
    </div>
  );
}
```

### Step-by-Step Flow

```
Initial Render:
  count = 0
  Display: "Count: 0 | Button"

User Clicks Button:
  handleClick() called
  ↓
  setCount(count + 1)
  ↓
  React updates count = 1
  ↓
  Component re-renders
  ↓
  Display: "Count: 1 | Button"

User Clicks Again:
  count = 2
  Display: "Count: 2 | Button"
  (and so on...)
```

### Important Rules

```javascript
// ✅ CORRECT - Call at top level
function Component() {
  const [count, setCount] = useState(0);
  return <div>{count}</div>;
}

// ❌ WRONG - Don't call in loop
function Component() {
  for (let i = 0; i < 5; i++) {
    const [count, setCount] = useState(0);  // ❌ NO!
  }
}

// ❌ WRONG - Don't call conditionally
function Component({ isVisible }) {
  if (isVisible) {
    const [count, setCount] = useState(0);  // ❌ NO!
  }
}
```

---

## 📚 Concept 3: Multiple States

### Explanation
You can have multiple `useState` calls in one component

### Code Example
```javascript
function TaskForm() {
  // State 1: Task name input
  const [name, setName] = useState('');
  
  // State 2: Whether task is completed
  const [completed, setCompleted] = useState(false);
  
  // State 3: Loading state
  const [loading, setLoading] = useState(false);
  
  return (
    <form>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Task name"
      />
      
      <input
        type="checkbox"
        checked={completed}
        onChange={(e) => setCompleted(e.target.checked)}
      />
      
      <button disabled={loading}>
        {loading ? 'Saving...' : 'Add Task'}
      </button>
    </form>
  );
}
```

### Line-by-Line Explanation

```javascript
const [name, setName] = useState('');
```
- Create state variable `name` with initial value `''` (empty string)
- `setName` = function to update `name`

```javascript
onChange={(e) => setName(e.target.value)}
```
- When input changes, call this function
- `e.target.value` = what user typed
- `setName()` = update state with new value

```javascript
<button disabled={loading}>
  {loading ? 'Saving...' : 'Add Task'}
</button>
```
- `disabled={loading}` = button disabled if loading is true
- `{loading ? 'Saving...' : 'Add Task'}` = conditional text

---

## 📚 Concept 4: useEffect Hook

### Explanation
**useEffect** = Hook that runs **side effects** after component renders
- Side effects = API calls, setting timers, etc.
- Runs when component mounts, updates, or unmounts

### Simple Example

```javascript
import { useState, useEffect } from 'react';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // LineEffect Hook:
  // Fetches tasks when component first loads
  useEffect(() => {
    // Line 1: Fetch tasks from API
    fetch('http://localhost:5000/api/tasks')
      .then(res => res.json())
      .then(data => {
        setTasks(data.data);        // Update state with tasks
        setLoading(false);          // Data loaded, stop loading
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);  // Empty array = run ONCE on mount
  
  // Display
  if (loading) return <p>Loading...</p>;
  
  return (
    <ul>
      {tasks.map(task => (
        <li key={task._id}>{task.name}</li>
      ))}
    </ul>
  );
}
```

### Dependency Array Explained

```javascript
// Runs ONCE when component first appears
useEffect(() => {
  console.log('Component mounted!');
}, []);  // 👈 Empty = run once

// Runs EVERY time component renders
useEffect(() => {
  console.log('Re-rendered!');
});  // 👈 No dependencies = run every time

// Runs when 'count' changes
useEffect(() => {
  console.log('Count changed!');
}, [count]);  // 👈 Run when count changes

// Runs when 'count' OR 'name' changes
useEffect(() => {
  console.log('Something changed!');
}, [count, name]);  // 👈 Run when either changes
```

### Cleanup Function (Unmount)

```javascript
useEffect(() => {
  // Setup
  console.log('Component mounted');
  
  // Cleanup (runs when component unmounts)
  return () => {
    console.log('Component unmounting!');
  };
}, []);
```

---

## 📚 Concept 5: Controlled Inputs (Two-Way Binding)

### Explanation
Keep input value in **state**, update state when input changes

### Code Example

```javascript
function TaskForm() {
  const [taskName, setTaskName] = useState('');
  
  const handleInputChange = (e) => {
    // e = event object
    // e.target.value = what user typed
    setTaskName(e.target.value);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page reload
    console.log('Task to create:', taskName);
    setTaskName('');  // Clear input after submit
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={taskName}              // Input value from state
        onChange={handleInputChange}  // Update state on change
        placeholder="Enter task..."
      />
      <button type="submit">Add Task</button>
    </form>
  );
}
```

### Line-by-Line Breakdown

```javascript
<input
  value={taskName}              // Display state value
  onChange={handleInputChange}  // When user types
/>
```

When user types:
1. `onChange` fires
2. Calls `handleInputChange(event)`
3. Gets `e.target.value` (what they typed)
4. Calls `setTaskName(newValue)`
5. State updates
6. Component re-renders
7. Input shows new value

### Flow Diagram
```
User types "Buy milk"
        ↓
onChange event fires
        ↓
handleInputChange(event)
        ↓
Extract e.target.value = "Buy milk"
        ↓
setTaskName("Buy milk")
        ↓
State updates
        ↓
Component re-renders
        ↓
Input shows "Buy milk"
```

---

## Summary Table

| Hook | Purpose | Example |
|------|---------|---------|
| **useState** | Manage state | `const [count, setCount] = useState(0)` |
| **useEffect** | Run after render | `useEffect(() => {...}, [])` |
| **Dependency Array** | When to run effect | `[count]` = run when count changes |

---

## Common Patterns

### Pattern 1: Form with Submit
```javascript
const [input, setInput] = useState('');

const handleSubmit = (e) => {
  e.preventDefault();
  // Do something with input
  setInput('');  // Clear
};

return (
  <form onSubmit={handleSubmit}>
    <input value={input} onChange={(e) => setInput(e.target.value)} />
    <button>Submit</button>
  </form>
);
```

### Pattern 2: Toggle Button
```javascript
const [isOpen, setIsOpen] = useState(false);

return (
  <>
    <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
    {isOpen && <div>Content</div>}
  </>
);
```

### Pattern 3: Load Data on Mount
```javascript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch('/api/data')
    .then(res => res.json())
    .then(data => {
      setData(data);
      setLoading(false);
    });
}, []);

return loading ? <p>Loading...</p> : <div>{/* use data */}</div>;
```

---

## Next: Read `07_REACT_CONTEXT_API.md`

# Phase 2.1: React Fundamentals

## 📚 Concept 1: What is React?

### Explanation
**React** = JavaScript library for building **interactive user interfaces (UIs)**

### Why React?
- **Component-based** (reusable building blocks)
- **Reactive** (UI updates when data changes, automatically)
- **Fast** (Virtual DOM = only updates what changed)
- **Popular** (huge ecosystem, many libraries)

### Without React (❌ Hard)
```html
<div id="tasks"></div>

<script>
  function render() {
    const tasks = [
      { id: 1, name: 'Buy milk', completed: false },
      { id: 2, name: 'Do homework', completed: true }
    ];
    
    let html = '<ul>';
    tasks.forEach(task => {
      html += `<li>${task.name} ${task.completed ? '✓' : ''}</li>`;
    });
    html += '</ul>';
    
    document.getElementById('tasks').innerHTML = html;
  }
  
  render();  // Have to manually re-render when data changes!
</script>
```

### With React (✅ Easy)
```javascript
function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          {task.name} {task.completed ? '✓' : ''}
        </li>
      ))}
    </ul>
  );
}

// Automatically updates when tasks change!
```

---

## 📚 Concept 2: JSX (JavaScript XML)

### Explanation
**JSX** = Write HTML inside JavaScript
- Mix JavaScript and HTML syntax
- Looks like HTML, but it's JavaScript
- Gets compiled to regular JavaScript

### Simple Example
```javascript
// JSX (what you write)
const greeting = <h1>Hello, Shoaib!</h1>;

// Compiles to (what it becomes)
const greeting = React.createElement('h1', null, 'Hello, Shoaib!');
```

### HTML vs JSX Differences
```javascript
// HTML
<div class="container">Hello</div>

// JSX (className instead of class)
<div className="container">Hello</div>

// Why? In JavaScript, 'class' is a reserved keyword
```

### Expression in JSX
```javascript
const name = "Shoaib";
const completed = true;

// Embed JavaScript using { }
<div>
  <p>Name: {name}</p>
  <p>Status: {completed ? 'Done' : 'Not done'}</p>
  <p>Count: {5 + 3}</p>
  <p>Random: {Math.random()}</p>
</div>
```

---

## 📚 Concept 3: Components

### Explanation
**Component** = JavaScript function that returns JSX

### Why Components?
- **Reusable** (write once, use many times)
- **Maintainable** (change one place, affects everywhere)
- **Testable** (easy to test individual pieces)

### Simple Components

```javascript
// Component 1: Welcome message
function Welcome() {
  return <h1>Welcome to Task Manager</h1>;
}

// Component 2: Button
function SubmitButton() {
  return <button>Submit</button>;
}

// Component 3: Task item
function TaskItem({ task }) {
  return (
    <div>
      <input type="checkbox" checked={task.completed} />
      <span>{task.name}</span>
    </div>
  );
}

// Using components
export default function App() {
  return (
    <div>
      <Welcome />                          {/* Component 1 */}
      <TaskItem task={{ name: 'Buy milk' }} />  {/* Component 2 */}
      <SubmitButton />                    {/* Component 3 */}
    </div>
  );
}
```

### Component Naming Rules
- ✅ `Welcome`, `TaskItem`, `MyButton` (PascalCase = capitalize first letter)
- ❌ `welcome`, `task_item`, `myButton` (Don't use these)

### Line-by-Line Breakdown

```javascript
function TaskItem({ task }) {             // Line 1: Component function
  return (                                // Line 2: What to display
    <div>                                 // Line 3: Container
      <input type="checkbox"              // Line 4: Checkbox
             checked={task.completed}    //         Use completed from task
      />
      <span>{task.name}</span>          // Line 5: Task name
    </div>
  );
}
```

**Line 1**: `function TaskItem({ task })`
- `TaskItem` = Component name
- `{ task }` = Destructuring parameter (extract task from props)

**Line 3**: `<div>` (JSX)
- Container to hold all elements
- Similar to `<section>` or `<article>`

**Line 4**: `checked={task.completed}`
- `checked` = HTML attribute
- `{task.completed}` = JavaScript value from props

---

## 📚 Concept 4: Props (Properties)

### Explanation
**Props** = Ways to pass data to components
- Like function parameters but for components
- Props are **read-only** (can't change them inside component)
- Parent component sends props to child component

### Simple Example

```javascript
// Parent component
function App() {
  return (
    <TaskItem 
      name="Buy milk"              {/* Prop: name */}
      completed={true}             {/* Prop: completed */}
      id={1}                       {/* Prop: id */}
    />
  );
}

// Child component (receives props)
function TaskItem(props) {
  console.log(props);
  // Output: { name: "Buy milk", completed: true, id: 1 }
  
  return (
    <div>
      <input type="checkbox" checked={props.completed} />
      <span>{props.name}</span>
    </div>
  );
}
```

### Destructuring Props (Cleaner)

```javascript
// Version 1: Without destructuring
function TaskItem(props) {
  return <span>{props.name}</span>;
}

// Version 2: With destructuring (cleaner!)
function TaskItem({ name, completed }) {
  return <span>{name} {completed ? '✓' : ''}</span>;
}
```

### Props Flow (Parent → Child)

```
App Component (Parent)
  │
  ├─ name="Buy milk"
  ├─ completed={true}
  └─ id={1}
        ↓
TaskItem Component (Child)
  │
  ├─ props.name = "Buy milk"
  ├─ props.completed = true
  └─ props.id = 1
```

### Props Are Read-Only
```javascript
// ❌ WRONG - Can't modify props
function TaskItem({ name }) {
  name = "New name";  // Error! Props are read-only
}

// ✅ CORRECT - Use local variable
function TaskItem({ name }) {
  const newName = "New name";  // Create new variable
  return <span>{newName}</span>;
}
```

---

## 📚 Concept 5: Importing/Exporting Components

### Explanation
Split code into multiple files for organization

### Simple Example

```javascript
// TaskItem.js
export function TaskItem({ task }) {
  return (
    <div>
      <input type="checkbox" checked={task.completed} />
      <span>{task.name}</span>
    </div>
  );
}

// TaskList.js
import { TaskItem } from './components/TaskItem';

export function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

// App.js (Main component)
import { TaskList } from './components/TaskList';

export default function App() {
  const tasks = [
    { id: 1, name: 'Buy milk', completed: false },
    { id: 2, name: 'Do homework', completed: true }
  ];
  
  return <TaskList tasks={tasks} />;
}
```

### Export Types
```javascript
// Method 1: Named export
export function TaskItem() { ... }
// Import: import { TaskItem } from './TaskItem';

// Method 2: Default export
export default function App() { ... }
// Import: import App from './App';

// You can have multiple named exports, but only ONE default export
```

---

## 📚 Concept 6: Using Emoji Map Function

### Explanation
`map()` = Loop through array and transform each item

### Real-World Analogy
```
Tasks Array: [Task1, Task2, Task3]
            ↓ (using .map())
          Process each task
            ↓
Result: [TaskDisplay1, TaskDisplay2, TaskDisplay3]
```

### Code Example
```javascript
// Array of tasks
const tasks = [
  { id: 1, name: 'Buy milk', completed: false },
  { id: 2, name: 'Do homework', completed: true },
  { id: 3, name: 'Call mom', completed: false }
];

// Transform to JSX elements
<ul>
  {tasks.map(task => (
    <li key={task.id}>
      {task.name} {task.completed ? '✓' : ''}
    </li>
  ))}
</ul>

// Creates:
// <li>Buy milk</li>
// <li>Do homework ✓</li>
// <li>Call mom</li>
```

### Why `key` prop?
```javascript
{tasks.map(task => (
  <TaskItem key={task.id} task={task} />
  //        ↑
  // Tells React which item is which
  // Helps with performance and animations
))}
```

---

## Summary Table

| Concept | What It Is | Example |
|---------|-----------|---------|
| **JSX** | HTML in JavaScript | `<div>Hello</div>` |
| **Component** | Reusable function that returns JSX | `function Welcome() { ... }` |
| **Props** | Pass data to components | `<Task name="Buy milk" />` |
| **State** | Data that changes (next section) | `const [count, setCount] = useState(0)` |
| **map()** | Loop through array | `array.map(item => <div>{item}</div>)` |

---

## Next: Read `06_REACT_HOOKS.md`

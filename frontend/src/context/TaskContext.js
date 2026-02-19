/**
 * TASK CONTEXT - Global State Management
 * 
 * This file creates a global context that ANY component can access
 * No need to pass props through multiple levels!
 * 
 * FLOW:
 * 1. Create context
 * 2. Wrap app with provider
 * 3. Use useTask hook in components
 * 4. Access tasks, loading, error, and functions from anywhere
 */

import { createContext, useState, useEffect } from 'react';

// Step 1: Create the context object
// This is like a "container" for global state
const TaskContext = createContext();

/**
 * TaskProvider Component
 * 
 * PURPOSE: Provides global task state to all children
 * PARAMETERS: children = all components wrapped inside
 * RETURNS: JSX with provider wrapping children
 * 
 * USAGE in index.js or App.js:
 * <TaskProvider>
 *   <App />
 * </TaskProvider>
 */

export function TaskProvider({ children }) {
  // ═══════════════════════════════════════════════════════════════════
  //  GLOBAL STATE
  // ═══════════════════════════════════════════════════════════════════

  const [tasks, setTasks] = useState([]);        // All tasks
  const [loading, setLoading] = useState(true);  // Fetching from DB?
  const [error, setError] = useState(null);      // Error message
  const [filter, setFilter] = useState('all');   // Filter: all/active/completed

  // ═══════════════════════════════════════════════════════════════════
  //  LIFECYCLE: Load tasks when component mounts
  // ═══════════════════════════════════════════════════════════════════

  useEffect(() => {
    fetchTasks();
  }, []);

  // ═══════════════════════════════════════════════════════════════════
  //  FUNCTION 1: FETCH ALL TASKS
  // ═══════════════════════════════════════════════════════════════════

  /**
   * PURPOSE: Load all tasks from database
   * PARAMETERS: None
   * RETURNS: None (updates state)
   * 
   * LINE-BY-LINE:
   * 1. Set loading = true (show loading spinner)
   * 2. Fetch tasks from backend API
   * 3. Parse JSON response
   * 4. Update tasks state with data
   * 5. If error, set error message
   * 6. Always set loading = false when done
   */

  const fetchTasks = async () => {
    try {
      setLoading(true);                           // LINE 1
      
      // LINE 2: Send GET request to backend
      const response = await fetch(
        'http://localhost:5000/api/tasks'
      );
      
      // LINE 3: Parse JSON
      const data = await response.json();
      
      // LINE 4: Check if request was successful
      if (!data.success) {
        throw new Error(data.message);
      }
      
      // LINE 5: Update state with tasks
      setTasks(data.data);
      
      // LINE 6: Clear any previous errors
      setError(null);

    } catch (err) {
      // LINE 7: If something goes wrong, save error
      console.error('❌ Error fetching tasks:', err);
      setError(err.message);
      
    } finally {
      // LINE 8: Always stop loading (success or error)
      setLoading(false);
    }
  };

  // ═══════════════════════════════════════════════════════════════════
  //  FUNCTION 2: CREATE NEW TASK
  // ═══════════════════════════════════════════════════════════════════

  /**
   * PURPOSE: Create a new task in database and add to state
   * PARAMETERS: taskName = what to do
   * RETURNS: created task object
   * 
   * FLOW:
   * 1. Send POST request with task name
   * 2. Get response from backend
   * 3. Add to tasks array
   * 4. Return the created task
   */

  const createTask = async (taskName) => {
    try {
      // LINE 1: Validate input
      if (!taskName.trim()) {
        setError('Task name cannot be empty');
        return null;
      }

      // LINE 2: Send POST request to create task
      const response = await fetch(
        'http://localhost:5000/api/tasks',
        {
          method: 'POST',                     // Create
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name: taskName })
        }
      );

      // LINE 3: Parse response
      const data = await response.json();

      // LINE 4: Check if successful
      if (!data.success) {
        throw new Error(data.message);
      }

      // LINE 5: Add new task to state
      const newTask = data.data;
      setTasks([...tasks, newTask]);

      // LINE 6: Clear errors
      setError(null);

      // LINE 7: Return created task
      return newTask;

    } catch (err) {
      console.error('❌ Error creating task:', err);
      setError(err.message);
      return null;
    }
  };

  // ═══════════════════════════════════════════════════════════════════
  //  FUNCTION 3: UPDATE TASK
  // ═══════════════════════════════════════════════════════════════════

  /**
   * PURPOSE: Update a task (mark complete, change name, etc)
   * PARAMETERS: 
   *   - taskId = which task to update
   *   - updates = what to change { completed: true, name: "..." }
   * RETURNS: updated task object
   */

  const updateTask = async (taskId, updates) => {
    try {
      // LINE 1: Send PUT request to update
      const response = await fetch(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          method: 'PUT',                      // Update
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updates)
        }
      );

      // LINE 2: Parse response
      const data = await response.json();

      // LINE 3: Check if successful
      if (!data.success) {
        throw new Error(data.message);
      }

      // LINE 4: Update state (replace old task with updated one)
      const updatedTask = data.data;
      setTasks(tasks.map(
        task => task._id === taskId ? updatedTask : task
        //      ↑ Find which task
        //                            ↑ Replace if match, keep if not
      ));

      // LINE 5: Clear errors
      setError(null);

      // LINE 6: Return updated task
      return updatedTask;

    } catch (err) {
      console.error('❌ Error updating task:', err);
      setError(err.message);
      return null;
    }
  };

  // ═══════════════════════════════════════════════════════════════════
  //  FUNCTION 4: DELETE TASK
  // ═══════════════════════════════════════════════════════════════════

  /**
   * PURPOSE: Delete a task from database and state
   * PARAMETERS: taskId = which task to delete
   * RETURNS: true if success, false if failed
   */

  const deleteTask = async (taskId) => {
    try {
      // LINE 1: Send DELETE request
      const response = await fetch(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          method: 'DELETE'
        }
      );

      // LINE 2: Parse response
      const data = await response.json();

      // LINE 3: Check if successful
      if (!data.success) {
        throw new Error(data.message);
      }

      // LINE 4: Remove from state (filter out deleted task)
      setTasks(tasks.filter(task => task._id !== taskId));

      // LINE 5: Clear errors
      setError(null);

      // LINE 6: Return success
      return true;

    } catch (err) {
      console.error('❌ Error deleting task:', err);
      setError(err.message);
      return false;
    }
  };

  // ═══════════════════════════════════════════════════════════════════
  //  FUNCTION 5: GET FILTERED TASKS
  // ═══════════════════════════════════════════════════════════════════

  /**
   * PURPOSE: Return tasks based on filter (all/active/completed)
   * PARAMETERS: None (uses global filter state)
   * RETURNS: Filtered array of tasks
   */

  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  // ═══════════════════════════════════════════════════════════════════
  //  PACKAGE & PROVIDE STATE
  // ═══════════════════════════════════════════════════════════════════

  const value = {
    // State
    tasks,
    loading,
    error,
    filter,
    filteredTasks: getFilteredTasks(),

    // Functions
    createTask,
    updateTask,
    deleteTask,
    fetchTasks,
    setFilter
  };

  // Return provider with value
  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

// Export context for useContext hook
export default TaskContext;

/**
 * EXPLANATION
 * ═════════
 * 
 * Why create separate functions?
 * ──────────────────────────────
 * - Encapsulation: API calls are centralized
 * - Reusability: Any component can call these
 * - Error handling: Consistent error messages
 * - Loading states: Show spinners during requests
 * 
 * What is setTasks([...tasks, newTask])?
 * ────────────────────────────────────────
 * [...tasks] = Create copy of current tasks array
 * then add newTask at end
 * Can't mutate state directly! Must create new array
 * 
 * What is tasks.filter(task => !task.completed)?
 * ───────────────────────────────────────────────
 * filter() = Keep only items that match condition
 * !task.completed = true means completed is false
 * So this keeps INCOMPLETE tasks
 * 
 * Why wrap in try...catch?
 * ────────────────────────
 * Network might fail
 * Backend might error
 * We catch and show error message gracefully
 * 
 * What is finally?
 * ────────────────
 * Runs ALWAYS (success or error)
 * Good place to stop loading spinner
 */

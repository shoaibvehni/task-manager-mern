/**
 * TASK LIST COMPONENT
 * 
 * PURPOSE: Display all tasks (or filtered tasks)
 * 
 * SHOWS:
 * - Loading spinner while fetching
 * - Error message if something goes wrong
 * - List of TaskItem components
 * - Empty state if no tasks
 */

import { useTask } from '../hooks/useTask';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import '../styles/TaskList.css';

function TaskList() {
  // ═══════════════════════════════════════════════════════════════════
  //  GET STATE FROM CONTEXT
  // ═══════════════════════════════════════════════════════════════════

  const {
    filteredTasks,  // Tasks to display (based on filter)
    loading,        // Is fetching?
    error,          // Error message
    filter,         // Current filter (all/active/completed)
    setFilter       // Function to change filter
  } = useTask();

  // ═══════════════════════════════════════════════════════════════════
  //  RENDER: LOADING STATE
  // ═══════════════════════════════════════════════════════════════════

  if (loading) {
    return (
      <div className="task-list">
        <div className="loading">
          <p>⏳ Loading tasks...</p>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════
  //  RENDER: ERROR STATE
  // ═══════════════════════════════════════════════════════════════════

  if (error) {
    return (
      <div className="task-list">
        <div className="error">
          <p>❌ Error: {error}</p>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════
  //  RENDER: NORMAL STATE
  // ═══════════════════════════════════════════════════════════════════

  return (
    <div className="task-list">
      {/* Add task form */}
      <TaskForm />

      {/* Filter buttons */}
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({filteredTasks.length})
        </button>

        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>

        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      {/* Empty state */}
      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>📭 {filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}</p>
          {filter !== 'all' && (
            <p className="subtitle">
              Try viewing <button onClick={() => setFilter('all')}>all tasks</button>
            </p>
          )}
        </div>
      ) : (
        // Tasks list
        <ul className="tasks-container">
          {filteredTasks.map(task => (
            <li key={task._id}>
              <TaskItem task={task} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;

/**
 * CODE EXPLANATION
 * ════════════════
 * 
 * Early Returns
 * ─────────────
 * if (loading) return ...
 * if (error) return ...
 * 
 * This pattern:
 * 1. Show loading first
 * 2. If error, show error
 * 3. If normal, show main content
 * 
 * Keeps logic simple and clean
 * 
 * What is key={task._id}?
 * ──────────────────────
 * Unique identifier for each task
 * React uses this to track which item is which
 * _id comes from MongoDB
 * 
 * Why map() over filteredTasks?
 * ─────────────────────────────
 * filteredTasks = based on current filter
 * So list updates when filter changes
 * If filter = 'completed', only shows completed tasks
 * If filter = 'active', only shows incomplete tasks
 * 
 * What is onClick={() => setFilter('all')}?
 * ──────────────────────────────────────────
 * When button clicked, update filter in context
 * This triggers re-render
 * filteredTasks changes
 * List displays different tasks
 * 
 * What is filter === 'all' ? 'active' : ''?
 * ────────────────────────────────────────
 * If current filter is 'all', add 'active' class
 * CSS can style active button differently
 * Tells user which filter is selected
 */

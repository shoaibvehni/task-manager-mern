/**
 * TASK ITEM COMPONENT
 * 
 * PURPOSE: Display single task with actions
 * 
 * SHOWS:
 * - Checkbox (mark complete/incomplete)
 * - Task name
 * - Delete button
 */

import { useTask } from '../hooks/useTask';
import '../styles/TaskItem.css';

function TaskItem({ task }) {
  // ═══════════════════════════════════════════════════════════════════
  //  GET FUNCTIONS FROM CONTEXT
  // ═══════════════════════════════════════════════════════════════════

  const { updateTask, deleteTask } = useTask();

  // ═══════════════════════════════════════════════════════════════════
  //  EVENT HANDLERS
  // ═══════════════════════════════════════════════════════════════════

  /**
   * handleToggleComplete
   * PURPOSE: When user clicks checkbox
   * ACTION: Toggle completed status
   */

  const handleToggleComplete = async () => {
    // Toggle the completed status and send to backend
    await updateTask(task._id, {
      completed: !task.completed
    });
  };

  /**
   * handleDelete
   * PURPOSE: When user clicks delete button
   * ACTION: Remove task from database and state
   */

  const handleDelete = async () => {
    // Ask for confirmation
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task._id);
    }
  };

  // ═══════════════════════════════════════════════════════════════════
  //  RENDER
  // ═══════════════════════════════════════════════════════════════════

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={handleToggleComplete}
        aria-label={`Mark "${task.name}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />

      {/* Task name */}
      <span className="task-name">
        {task.name}
      </span>

      {/* Delete button */}
      <button
        className="delete-button"
        onClick={handleDelete}
        aria-label={`Delete "${task.name}"`}
      >
        🗑️
      </button>
    </div>
  );
}

export default TaskItem;

/**
 * CODE EXPLANATION
 * ════════════════
 * 
 * What is aria-label?
 * ──────────────────
 * Accessibility feature
 * Screen readers use it to describe elements
 * Good practice for inclusive apps
 * 
 * What does ${task.completed ? 'completed' : ''}?
 * ───────────────────────────────────────────────
 * Adds 'completed' class if task.completed = true
 * CSS can use this to style (strikethrough)
 * 
 * Why window.confirm()?
 * ────────────────────
 * Shows confirmation dialog
 * User must click "OK" or "Cancel"
 * Prevents accidental deletions
 * 
 * Why const { updateTask, deleteTask } = useTask()?
 * ──────────────────────────────────────────────────
 * Get functions from context
 * Can call them in event handlers
 * Updates global state
 */

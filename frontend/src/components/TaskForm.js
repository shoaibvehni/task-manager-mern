/**
 * TASK FORM COMPONENT
 * 
 * PURPOSE: Input form to create new task
 * 
 * FLOW:
 * 1. User types task name
 * 2. User clicks "Add Task"
 * 3. Form stores input in state
 * 4. Call createTask() from context
 * 5. Clear input after success
 */

import { useState } from 'react';
import { useTask } from '../hooks/useTask';
import '../styles/TaskForm.css';

function TaskForm() {
  // ═══════════════════════════════════════════════════════════════════
  //  LOCAL STATE
  // ═══════════════════════════════════════════════════════════════════

  const [taskName, setTaskName] = useState('');  // Input value
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ═══════════════════════════════════════════════════════════════════
  //  GLOBAL STATE (from context)
  // ═══════════════════════════════════════════════════════════════════

  const { createTask, error } = useTask();

  // ═══════════════════════════════════════════════════════════════════
  //  EVENT HANDLER
  // ═══════════════════════════════════════════════════════════════════

  /**
   * handleSubmit
   * PURPOSE: When user submits form
   * FLOW:
   * 1. Prevent page reload
   * 2. Validate input
   * 3. Call createTask from context
   * 4. Clear input on success
   */

  const handleSubmit = async (e) => {
    // LINE 1: Prevent form default behavior (page reload)
    e.preventDefault();

    // LINE 2: Show loading state
    setIsSubmitting(true);

    try {
      // LINE 3: Create task via context
      const result = await createTask(taskName);

      // LINE 4: If successful, clear input
      if (result) {
        setTaskName('');
      }

    } finally {
      // LINE 5: Stop loading (always)
      setIsSubmitting(false);
    }
  };

  // ═══════════════════════════════════════════════════════════════════
  //  RENDER
  // ═══════════════════════════════════════════════════════════════════

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {/* Error message */}
      {error && <p className="error-message">❌ {error}</p>}

      {/* Input field */}
      <input
        type="text"
        className="task-input"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="What needs to be done?"
        disabled={isSubmitting}
      />

      {/* Submit button */}
      <button
        type="submit"
        className="add-button"
        disabled={isSubmitting || !taskName.trim()}
      >
        {isSubmitting ? '⏳ Adding...' : '➕ Add Task'}
      </button>
    </form>
  );
}

export default TaskForm;

/**
 * CODE EXPLANATION
 * ════════════════
 * 
 * What is onChange?
 * ────────────────
 * Runs every time user types in input
 * Updates local state with new value
 * 
 * What is e.preventDefault()?
 * ──────────────────────────
 * Prevents form from doing default:
 * - Page reload
 * - Form submission to server
 * We handle it with JavaScript instead
 * 
 * What is disabled={isSubmitting}?
 * ────────────────────────────────
 * When isSubmitting = true, input is disabled
 * Prevents user from typing while sending to server
 * 
 * What is disabled={!taskName.trim()}?
 * ─────────────────────────────────────
 * taskName.trim() = remove spaces from input
 * !taskName.trim() = true if empty
 * Button is disabled if input is empty
 * 
 * Why {isSubmitting ? '⏳ Adding...' : '➕ Add Task'}?
 * ──────────────────────────────────────────────────
 * Shows different text based on state:
 * - While submitting: "⏳ Adding..."
 * - Normal: "➕ Add Task"
 * User sees loading state
 */

/**
 * CUSTOM HOOK: useTask
 * 
 * PURPOSE: Shorter, cleaner way to access TaskContext
 * Instead of: useContext(TaskContext)
 * Write: useTask()
 * 
 * USAGE:
 * const { tasks, createTask, loading } = useTask();
 */

import { useContext } from 'react';
import TaskContext from '../context/TaskContext';

export function useTask() {
  // Get context
  const context = useContext(TaskContext);

  // Check if used inside TaskProvider
  if (!context) {
    throw new Error(
      '❌ useTask must be used inside <TaskProvider>'
    );
  }

  // Return context
  return context;
}

/**
 * EXPLANATION
 * ═════════
 * 
 * Why this error check?
 * ─────────────────────
 * If someone uses useTask() outside <TaskProvider>,
 * it will be undefined
 * Better to throw clear error than silent failure
 * 
 * How to use?
 * ──────────
 * import { useTask } from '../hooks/useTask';
 * 
 * function MyComponent() {
 *   const { tasks, createTask } = useTask();
 *   // Now use tasks and createTask
 * }
 */

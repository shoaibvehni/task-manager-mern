/**
 * API SERVICE - Centralized API calls
 * 
 * This is optional but recommended for cleaner code
 * Keeps all backend communication in one place
 */

const API_BASE_URL = 'http://localhost:5000/api';

// Fetch all tasks
export async function getAllTasks() {
  const response = await fetch(`${API_BASE_URL}/tasks`);
  return response.json();
}

// Create task
export async function createTask(name) {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  return response.json();
}

// Update task
export async function updateTask(id, updates) {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });
  return response.json();
}

// Delete task
export async function deleteTask(id) {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: 'DELETE'
  });
  return response.json();
}

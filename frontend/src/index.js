/**
 * ENTRY POINT - index.js
 * 
 * PURPOSE: Start React app
 * 1. Import styles
 * 2. Import App component
 * 3. Wrap with TaskProvider (global state)
 * 4. Render to HTML
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import './index.css';
import App from './App';
import { TaskProvider } from './context/TaskContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <TaskProvider>
      <App />
    </TaskProvider>
  </React.StrictMode>
);

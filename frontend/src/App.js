/**
 * APP COMPONENT
 * 
 * PURPOSE: Main app component
 * Wraps everything with TaskProvider (global state)
 */

import HomePage from './pages/HomePage';
import './App.css';

function App() {
  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;

/**
 * HOME PAGE
 * 
 * PURPOSE: Main page of app
 * DISPLAYS: Task list with title
 */

import TaskList from '../components/TaskList';
import '../styles/HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      {/* Header */}
      <header className="app-header">
        <h1>📋 Task Manager</h1>
        <p>Stay organized and productive</p>
      </header>

      {/* Main content */}
      <main className="app-main">
        <TaskList />
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Made with ❤️ using MERN Stack</p>
      </footer>
    </div>
  );
}

export default HomePage;

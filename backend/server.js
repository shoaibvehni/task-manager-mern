/**
 * SERVER SETUP & ENTRY POINT
 * Purpose: Start Express server, connect database, enable CORS, set up routes
 * 
 * FLOW:
 * 1. Load environment variables (.env)
 * 2. Import Express and other modules
 * 3. Connect to MongoDB
 * 4. Set up middleware (parse JSON, CORS)
 * 5. Set up routes (task routes)
 * 6. Start listening on port
 */

// ═══════════════════════════════════════════════════════════════════
//  STEP 1: LOAD ENVIRONMENT VARIABLES
// ═══════════════════════════════════════════════════════════════════

require("dotenv").config();

// ═══════════════════════════════════════════════════════════════════
//  STEP 2: IMPORT REQUIRED MODULES
// ═══════════════════════════════════════════════════════════════════

const express = require("express");
const connectDB = require("./db/connection");  // MongoDB connection
const taskRoutes = require("./routes/taskRoutes");  // Task API routes
const errorHandler = require("./middleware/errorHandler");  // Error handling

// ═══════════════════════════════════════════════════════════════════
//  STEP 3: CREATE EXPRESS APP
// ═══════════════════════════════════════════════════════════════════

const app = express();
const PORT = process.env.PORT || 5000;

// ═══════════════════════════════════════════════════════════════════
//  STEP 4: CONNECT TO DATABASE
// ═══════════════════════════════════════════════════════════════════

// Call connectDB function to establish MongoDB connection
// This happens ONCE when server starts
connectDB();

// ═══════════════════════════════════════════════════════════════════
//  STEP 5: MIDDLEWARE (PRE-PROCESSING)
// ═══════════════════════════════════════════════════════════════════

/**
 * express.json()
 * Purpose: Parse incoming JSON from request body
 * When client sends: { "name": "Task" }
 * req.body automatically becomes that object
 * Without this, req.body would be undefined
 */
app.use(express.json());

/**
 * CORS (Cross-Origin Resource Sharing)
 * Purpose: Allow frontend (different port) to call backend APIs
 * Without this: Browser blocks requests from frontend to backend
 */
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');  // Allow any origin
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');  // Allow these methods
  res.header('Access-Control-Allow-Headers', 'Content-Type');  // Allow Content-Type header
  next();  // Continue to next middleware/route
});

// ═══════════════════════════════════════════════════════════════════
//  STEP 6: HEALTH CHECK ROUTE
// ═══════════════════════════════════════════════════════════════════

/**
 * Test endpoint to verify server is running
 * Visit: http://localhost:5000/
 */
app.get("/", (req, res) => {
  res.json({
    message: "✅ Server running successfully!",
    timestamp: new Date(),
    environment: process.env.NODE_ENV
  });
});

// ═══════════════════════════════════════════════════════════════════
//  STEP 7: API ROUTES
// ═══════════════════════════════════════════════════════════════════

/**
 * Mount task routes
 * All requests to /api/tasks* go through taskRoutes
 * 
 * Example:
 * GET /api/tasks → calls router.get('/')
 * POST /api/tasks → calls router.post('/')
 * PUT /api/tasks/:id → calls router.put('/:id')
 * DELETE /api/tasks/:id → calls router.delete('/:id')
 */
app.use("/api/tasks", taskRoutes);

// ═══════════════════════════════════════════════════════════════════
//  STEP 8: 404 HANDLER (No route matched)
// ═══════════════════════════════════════════════════════════════════

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.path}`,
    hint: "Check your API endpoint path"
  });
});

// ═══════════════════════════════════════════════════════════════════
//  STEP 9: ERROR HANDLER (catches all errors from routes/middleware)
// ═══════════════════════════════════════════════════════════════════

app.use(errorHandler);

// ═══════════════════════════════════════════════════════════════════
//  STEP 10: START SERVER
// ═══════════════════════════════════════════════════════════════════

/**
 * app.listen()
 * Purpose: Start Express server on specified port
 * 
 * Callback function runs when server starts successfully
 */
app.listen(PORT, () => {
  console.log(`
┌─────────────────────────────────────────┐
│  🚀 SERVER STARTED SUCCESSFULLY!       │
├─────────────────────────────────────────┤
│  Port: ${PORT}                              │
│  Environment: ${process.env.NODE_ENV || 'development'}      │
│  API Base: http://localhost:${PORT}/api   │
└─────────────────────────────────────────┘
  `);
});

/**
 * DETAILED EXPLANATION
 * ════════════════════
 * 
 * What is middleware?
 * ───────────────────
 * Functions that run on EVERY request before route handlers
 * Order matters! Express runs them in order they're defined
 * 
 * app.use() = Register middleware
 * Middleware BEFORE route definitions = runs first
 * Middleware AFTER route definitions = runs last (usually error handlers)
 * 
 * What is app.use((req, res, next) => {})?
 * ─────────────────────────────────────────
 * Custom middleware function
 * req = request object
 * res = response object
 * next = function to call to move to next middleware
 * 
 * Why CORS?
 * ────────
 * Frontend runs on http://localhost:3000
 * Backend runs on http://localhost:5000
 * Different ports = different origin
 * Browser security blocks cross-origin requests
 * CORS tells browser: "Allow this cross-origin request"
 * 
 * Why app.use((req, res) => {}) at the end?
 * ──────────────────────────────────────────
 * This catches requests to routes that don't exist
 * If no route matches, this runs
 * Returns 404: Not Found
 * 
 * What is process.env.PORT?
 * ────────────────────────
 * Reads PORT from .env file
 * If not set, uses default 5000
 * 
 * What is next()?
 * ──────────────
 * Tells Express: "Done with this middleware, move to next"
 * Without next(), request stops and nothing happens
 * 
 * Why console.log() with fancy formatting?
 * ─────────────────────────────────────────
 * Makes it easier to see server started
 * Helps during development to verify everything works
 * 
 * MIDDLEWARE EXECUTION ORDER:
 * ───────────────────────────
 * 1. require("dotenv").config() - Load .env
 * 2. require(modules) - Import all modules
 * 3. app.use(express.json()) - Parse JSON
 * 4. app.use(CORS middleware) - Allow cross-origin
 * 5. POST /api/tasks → taskRoutes.js → taskController
 * 6. If no route matches → 404 handler
 * 7. If error occurs → errorHandler
 */

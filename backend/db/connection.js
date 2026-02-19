/**
 * DATABASE CONNECTION
 * Purpose: Connect Node.js to MongoDB
 * This runs ONCE when server starts
 */

const mongoose = require('mongoose');
require('dotenv').config();  // Load .env variables

// Get connection string from .env
const MONGODB_URI = process.env.MONGODB_URI;

/**
 * connectDB Function
 * PURPOSE: Establish connection to MongoDB
 * PARAMETERS: None
 * RETURNS: Promise (connection established or error)
 * 
 * FLOW:
 * 1. Read connection string from .env
 * 2. Try to connect to MongoDB
 * 3. If success: Log message, continue
 * 4. If fail: Log error, exit process
 */

async function connectDB() {
  try {
    // LINE 1: Attempt connection to MongoDB
    // mongoose.connect() returns a promise (takes time)
    // await = wait for connection before continuing
    await mongoose.connect(MONGODB_URI);

    // LINE 2: If we reach here, connection successful!
    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📍 Database: ${MONGODB_URI}`);

  } catch (error) {
    // LINE 3: If connection fails, catch error here
    console.error('❌ MongoDB Connection Failed');
    console.error('Error:', error.message);
    
    // LINE 4: Exit process (don't continue without database)
    process.exit(1);  // 1 = exit with error code
  }
}

// Export function so server.js can use it
module.exports = connectDB;

/**
 * EXPLANATION:
 * 
 * Why async?
 * ─────────
 * Connecting to database takes time (network request).
 * Without async/await, code would continue before connection loads.
 * With async/await, we WAIT for connection before continuing.
 * 
 * What is try...catch?
 * ────────────────────
 * try = Attempt something that might fail
 * catch = If it fails, do something about error
 * Like: Try to pick up glass. Catch if it breaks.
 * 
 * Why process.exit(1)?
 * ────────────────────
 * If database doesn't connect, app can't work.
 * process.exit(1) = Stop entire Node process
 * 0 = successful exit
 * 1 = error exit
 * 
 * USAGE IN SERVER.JS:
 * ───────────────────
 * const connectDB = require('./db/connection');
 * await connectDB();  // Call this on startup
 */

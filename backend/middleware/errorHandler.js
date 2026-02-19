/**
 * ERROR HANDLER MIDDLEWARE
 * Purpose: Catch all errors from entire app and respond gracefully
 */

/**
 * Error Handler Function
 * ══════════════════════
 * Parameters:
 * - err: The error object
 * - req: The request
 * - res: The response
 * - next: Continue to next middleware
 * 
 * Route all errors through this function
 */

const errorHandler = (err, req, res, next) => {
  console.error('🔴 ERROR:', err.message);

  // Default error
  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  // Check for Mongoose validation errors
  if (err.name === 'ValidationError') {
    status = 400;
    // Get first validation error message
    const messages = Object.values(err.errors).map(e => e.message);
    message = messages.join(', ');
  }

  // Check for Mongoose casting errors
  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID format';
  }

  // Send error response
  res.status(status).json({
    success: false,
    message: message,
    error: process.env.NODE_ENV === 'development' ? err : undefined
  });
};

module.exports = errorHandler;

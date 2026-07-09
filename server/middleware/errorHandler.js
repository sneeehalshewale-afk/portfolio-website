// server/middleware/errorHandler.js
// Centralized error-handling middleware. Must be registered LAST in app.js.

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // MySQL specific errors
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ success: false, message: 'Duplicate entry found.' });
  }
  if (err.code === 'ER_NO_SUCH_TABLE') {
    return res.status(500).json({ success: false, message: 'Database table not found. Did you run the SQL script?' });
  }
  if (err.code === 'ECONNREFUSED') {
    return res.status(500).json({ success: false, message: 'Database connection refused. Is MySQL running?' });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
};

module.exports = errorHandler;

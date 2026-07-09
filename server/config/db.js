// server/config/db.js
// Sets up and exports a MySQL connection pool using mysql2

const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool (better than a single connection for handling
// multiple simultaneous requests)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'portfolio_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Use the promise-based wrapper so we can use async/await in controllers
const promisePool = pool.promise();

// Quick connection test on startup
pool.getConnection((err, connection) => {
  if (err) {
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      console.error('Database connection was closed.');
    } else if (err.code === 'ER_CON_COUNT_ERROR') {
      console.error('Database has too many connections.');
    } else if (err.code === 'ECONNREFUSED') {
      console.error('Database connection was refused.');
    }
    console.error('MySQL connection error:', err.message);
    return;
  }
  if (connection) {
    console.log('MySQL connected successfully.');
    connection.release();
  }
});

module.exports = promisePool;

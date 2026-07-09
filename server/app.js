// server/app.js
// Entry point for the Express backend server

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const projectRoutes = require('./routes/projectRoutes');
const contactRoutes = require('./routes/contactRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ------------------ Middleware ------------------
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// ------------------ Routes ------------------
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Portfolio API is running.' });
});

app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// Centralized error handler (must be last)
app.use(errorHandler);

// ------------------ Start Server ------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;

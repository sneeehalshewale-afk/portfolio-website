// server/models/contactModel.js
// Data access layer for the "contacts" table

const db = require('../config/db');

const ContactModel = {
  // Get all contact messages, most recent first
  getAll: async () => {
    const [rows] = await db.query(
      'SELECT * FROM contacts ORDER BY created_at DESC'
    );
    return rows;
  },

  // Insert a new contact message
  create: async ({ name, email, subject, message }) => {
    const [result] = await db.query(
      `INSERT INTO contacts (name, email, subject, message)
       VALUES (?, ?, ?, ?)`,
      [name, email, subject, message]
    );
    return { id: result.insertId, name, email, subject, message };
  }
};

module.exports = ContactModel;

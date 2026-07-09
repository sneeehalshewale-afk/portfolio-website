// server/models/projectModel.js
// Data access layer for the "projects" table

const db = require('../config/db');

const ProjectModel = {
  // Get all projects, most recent first
  getAll: async () => {
    const [rows] = await db.query(
      'SELECT * FROM projects ORDER BY created_at DESC'
    );
    return rows;
  },

  // Get a single project by id
  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [id]);
    return rows[0];
  },

  // Create a new project
  create: async ({ title, description, technology, github, demo, image }) => {
    const [result] = await db.query(
      `INSERT INTO projects (title, description, technology, github, demo, image)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [title, description, technology, github, demo, image]
    );
    return { id: result.insertId, title, description, technology, github, demo, image };
  },

  // Update an existing project
  update: async (id, { title, description, technology, github, demo, image }) => {
    const [result] = await db.query(
      `UPDATE projects
       SET title = ?, description = ?, technology = ?, github = ?, demo = ?, image = ?
       WHERE id = ?`,
      [title, description, technology, github, demo, image, id]
    );
    return result.affectedRows;
  },

  // Delete a project
  remove: async (id) => {
    const [result] = await db.query('DELETE FROM projects WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = ProjectModel;

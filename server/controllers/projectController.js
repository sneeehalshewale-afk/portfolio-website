// server/controllers/projectController.js
// Business logic for project-related requests

const ProjectModel = require('../models/projectModel');

// Helper to validate incoming project data
const validateProject = (data) => {
  const errors = [];
  if (!data.title || data.title.trim() === '') errors.push('Title is required.');
  if (!data.description || data.description.trim() === '') errors.push('Description is required.');
  if (!data.technology || data.technology.trim() === '') errors.push('Technology is required.');
  return errors;
};

// GET /api/projects
exports.getAllProjects = async (req, res, next) => {
  try {
    const projects = await ProjectModel.getAll();
    res.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:id
exports.getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project id.' });
    }
    const project = await ProjectModel.getById(id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.status(200).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects
exports.createProject = async (req, res, next) => {
  try {
    const errors = validateProject(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed.', errors });
    }
    const { title, description, technology, github, demo, image } = req.body;
    const newProject = await ProjectModel.create({
      title,
      description,
      technology,
      github: github || '',
      demo: demo || '',
      image: image || ''
    });
    res.status(201).json({ success: true, message: 'Project created successfully.', data: newProject });
  } catch (error) {
    next(error);
  }
};

// PUT /api/projects/:id
exports.updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project id.' });
    }
    const existing = await ProjectModel.getById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    const errors = validateProject(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed.', errors });
    }
    const { title, description, technology, github, demo, image } = req.body;
    await ProjectModel.update(id, {
      title,
      description,
      technology,
      github: github || '',
      demo: demo || '',
      image: image || ''
    });
    res.status(200).json({ success: true, message: 'Project updated successfully.' });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id
exports.deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project id.' });
    }
    const existing = await ProjectModel.getById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    await ProjectModel.remove(id);
    res.status(200).json({ success: true, message: 'Project deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

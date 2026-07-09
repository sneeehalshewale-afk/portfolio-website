// client/src/services/api.js
// Centralized Axios instance and API helper functions

import axios from 'axios';

// Base URL comes from environment variable in production (set on Vercel),
// falls back to local backend during development.
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// -------------------- Projects --------------------
export const getProjects = () => api.get('/projects');
export const getProjectById = (id) => api.get(`/projects/${id}`);
export const createProject = (data) => api.post('/projects', data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// -------------------- Contact --------------------
export const submitContactForm = (data) => api.post('/contact', data);
export const getContacts = () => api.get('/contact');

export default api;

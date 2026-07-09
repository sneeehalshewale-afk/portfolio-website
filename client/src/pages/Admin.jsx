// client/src/pages/Admin.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} from '../services/api';
import Spinner from '../components/Spinner';

const emptyForm = {
  title: '',
  description: '',
  technology: '',
  github: '',
  demo: '',
  image: ''
};

const Admin = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await getProjects();
      setProjects(response.data.data);
    } catch (err) {
      toast.error('Failed to load projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.technology) {
      toast.error('Title, description, and technology are required.');
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        await updateProject(editingId, formData);
        toast.success('Project updated successfully.');
      } else {
        await createProject(formData);
        toast.success('Project added successfully.');
      }
      resetForm();
      fetchProjects();
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project.id);
    setFormData({
      title: project.title,
      description: project.description,
      technology: project.technology,
      github: project.github || '',
      demo: project.demo || '',
      image: project.image || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteProject(id);
      toast.success('Project deleted successfully.');
      fetchProjects();
    } catch (err) {
      toast.error('Failed to delete project.');
    }
  };

  return (
    <section className="section admin-page">
      <div className="container">
        <h1 className="section-title">Admin Panel</h1>
        <p className="section-subtitle">Manage your portfolio projects</p>

        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit Project' : 'Add New Project'}</h3>

          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Project title" />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange} placeholder="Project description" />
          </div>

          <div className="form-group">
            <label>Technology (comma separated)</label>
            <input type="text" name="technology" value={formData.technology} onChange={handleChange} placeholder="React, Node.js, MySQL" />
          </div>

          <div className="form-group">
            <label>GitHub URL</label>
            <input type="text" name="github" value={formData.github} onChange={handleChange} placeholder="https://github.com/..." />
          </div>

          <div className="form-group">
            <label>Live Demo URL</label>
            <input type="text" name="demo" value={formData.demo} onChange={handleChange} placeholder="https://your-demo.com" />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="/uploads/project.jpg" />
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <h3 className="admin-list-title">All Projects</h3>
        {loading ? (
          <Spinner />
        ) : projects.length === 0 ? (
          <p className="empty-state">No projects yet. Add one above.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Technology</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>{project.id}</td>
                    <td>{project.title}</td>
                    <td>{project.technology}</td>
                    <td className="admin-table-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => handleEdit(project)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(project.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default Admin;

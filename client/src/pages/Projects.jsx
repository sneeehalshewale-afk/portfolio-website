// client/src/pages/Projects.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getProjects } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import Spinner from '../components/Spinner';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await getProjects();
        setProjects(response.data.data);
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to load projects. Please try again later.';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section className="section projects-page">
      <div className="container">
        <h1 className="section-title">My Projects</h1>
        <p className="section-subtitle">A selection of things I've built</p>

        {loading && <Spinner />}

        {!loading && error && (
          <p className="empty-state">{error}</p>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="empty-state">No projects available yet. Check back soon!</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

// client/src/components/ProjectCard.jsx
import React from 'react';

const FALLBACK_IMAGE = 'https://placehold.co/600x400?text=Project';

const ProjectCard = ({ project }) => {
  const { title, description, technology, github, demo, image } = project;

  return (
    <div className="project-card fade-in-up">
      <div className="project-card-image">
        <img
          src={image || FALLBACK_IMAGE}
          alt={title}
          onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
        />
      </div>
      <div className="project-card-body">
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        <div className="project-tech">
          {technology.split(',').map((tech, idx) => (
            <span key={idx} className="tech-badge">{tech.trim()}</span>
          ))}
        </div>
        <div className="project-links">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              GitHub
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

// client/src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-image fade-in-up">
          <img
            src="https://api.dicebear.com/7.x/initials/svg?seed=John%20Doe&backgroundColor=6c5ce7"
            alt="Profile"
          />
        </div>
        <div className="hero-text fade-in-up">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">John Doe</h1>
          <h2 className="hero-role">AI &amp; Machine Learning Student</h2>
          <p className="hero-intro">
            I build intelligent, full-stack web applications and explore the
            intersection of machine learning and modern software engineering.
            Passionate about solving real-world problems with clean, scalable code.
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">View Projects</Link>
            <Link to="/contact" className="btn btn-outline">Contact Me</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

// client/src/components/AboutCard.jsx
import React from 'react';

const AboutCard = ({ icon, title, children }) => {
  return (
    <div className="about-card fade-in-up">
      <div className="about-card-icon">{icon}</div>
      <h3>{title}</h3>
      <div className="about-card-content">{children}</div>
    </div>
  );
};

export default AboutCard;

// client/src/components/SkillCard.jsx
import React from 'react';

const SkillCard = ({ icon, name, level }) => {
  return (
    <div className="skill-card fade-in-up">
      <div className="skill-icon">{icon}</div>
      <h4>{name}</h4>
      <div className="skill-bar">
        <div className="skill-bar-fill" style={{ width: `${level}%` }} />
      </div>
    </div>
  );
};

export default SkillCard;

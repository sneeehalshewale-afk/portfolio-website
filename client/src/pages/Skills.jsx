// client/src/pages/Skills.jsx
import React from 'react';
import SkillCard from '../components/SkillCard';

const SKILLS = [
  { name: 'HTML', icon: '🌐', level: 95 },
  { name: 'CSS', icon: '🎨', level: 90 },
  { name: 'JavaScript', icon: '⚡', level: 88 },
  { name: 'React.js', icon: '⚛️', level: 85 },
  { name: 'Node.js', icon: '🟢', level: 80 },
  { name: 'Express.js', icon: '🚂', level: 80 },
  { name: 'MySQL', icon: '🗄️', level: 82 },
  { name: 'Java', icon: '☕', level: 75 },
  { name: 'Python', icon: '🐍', level: 85 },
  { name: 'Git', icon: '📦', level: 88 },
  { name: 'GitHub', icon: '🐙', level: 88 }
];

const Skills = () => {
  return (
    <section className="section skills-page">
      <div className="container">
        <h1 className="section-title">My Skills</h1>
        <p className="section-subtitle">Technologies and tools I work with</p>

        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <SkillCard key={skill.name} name={skill.name} icon={skill.icon} level={skill.level} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

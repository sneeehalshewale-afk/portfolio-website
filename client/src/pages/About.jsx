// client/src/pages/About.jsx
import React from 'react';
import AboutCard from '../components/AboutCard';

const About = () => {
  return (
    <section className="section about-page">
      <div className="container">
        <h1 className="section-title">About Me</h1>
        <p className="section-subtitle">A quick look at who I am and what I do</p>

        <div className="about-grid">
          <AboutCard icon="🎓" title="Education">
            <p><strong>B.Tech in Artificial Intelligence &amp; Machine Learning</strong></p>
            <p>XYZ Institute of Technology, 2022 – 2026</p>
            <p>CGPA: 8.7 / 10</p>
          </AboutCard>

          <AboutCard icon="🎯" title="Career Objective">
            <p>
              To secure a challenging position as a full-stack or ML engineer
              where I can apply my technical skills, keep learning emerging
              technologies, and contribute to impactful, real-world products.
            </p>
          </AboutCard>

          <AboutCard icon="💻" title="Technical Profile">
            <p>
              Full-stack web development (MERN), machine learning fundamentals,
              REST API design, database management, and version control with Git.
            </p>
          </AboutCard>

          <AboutCard icon="🏢" title="Experience">
            <p><strong>Web Development Intern</strong> — Tech Solutions Pvt. Ltd. (2025)</p>
            <p>Built and maintained REST APIs and React components for an internal dashboard product.</p>
          </AboutCard>

          <AboutCard icon="🏆" title="Achievements">
            <p>• Winner, Inter-College Hackathon 2025</p>
            <p>• Published a research paper on NLP-based resume screening</p>
            <p>• Completed 5+ certifications in AI/ML and Web Development</p>
          </AboutCard>

          <AboutCard icon="🎨" title="Hobbies">
            <p>Competitive programming, chess, reading tech blogs, and building side projects.</p>
          </AboutCard>
        </div>
      </div>
    </section>
  );
};

export default About;

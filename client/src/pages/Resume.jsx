// client/src/pages/Resume.jsx
import React from 'react';

const Resume = () => {
  return (
    <section className="section resume-page">
      <div className="container">
        <h1 className="section-title">Resume</h1>
        <p className="section-subtitle">Download or preview my latest resume</p>

        <div className="resume-actions">
          <a href="/resume.pdf" download className="btn btn-primary">
            Download Resume (PDF)
          </a>
        </div>

        <div className="resume-preview">
          <iframe
            src="/resume.pdf"
            title="Resume Preview"
            width="100%"
            height="700px"
          >
            This browser does not support embedded PDFs. Please use the download button above.
          </iframe>
        </div>
        <p className="resume-note">
          Note: Place your actual <code>resume.pdf</code> file inside the{' '}
          <code>client/public</code> folder so it can be previewed and downloaded above.
        </p>
      </div>
    </section>
  );
};

export default Resume;

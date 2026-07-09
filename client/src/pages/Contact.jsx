// client/src/pages/Contact.jsx
import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <section className="section contact-page">
      <div className="container">
        <h1 className="section-title">Get In Touch</h1>
        <p className="section-subtitle">
          Have a question or want to work together? Send me a message.
        </p>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>📧 youremail@example.com</p>
            <p>📍 Maharashtra, India</p>
            <p>📱 +91 00000 00000</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;

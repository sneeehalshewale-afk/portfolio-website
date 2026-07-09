-- =====================================================
-- Portfolio Website Database Setup Script
-- =====================================================

CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- =====================================================
-- Table: projects
-- =====================================================
DROP TABLE IF EXISTS projects;
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    technology VARCHAR(255) NOT NULL,
    github VARCHAR(255),
    demo VARCHAR(255),
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Table: contacts
-- =====================================================
DROP TABLE IF EXISTS contacts;
CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Sample Data: projects
-- =====================================================
INSERT INTO projects (title, description, technology, github, demo, image) VALUES
('AI-Based Resume Screening System',
 'A machine learning powered application that automatically screens resumes and ranks candidates based on job description similarity using NLP techniques.',
 'Python, Scikit-learn, Flask, React',
 'https://github.com/yourusername/resume-screening',
 'https://resume-screening-demo.vercel.app',
 '/uploads/project1.jpg'),

('Personal Portfolio Website',
 'A full-stack personal portfolio website built with React, Node.js, Express, and MySQL featuring an admin panel with complete CRUD functionality.',
 'React.js, Node.js, Express.js, MySQL',
 'https://github.com/yourusername/portfolio-website',
 'https://yourportfolio.vercel.app',
 '/uploads/project2.jpg'),

('E-Commerce Web Application',
 'A responsive e-commerce platform with product listing, cart management, secure checkout, and an admin dashboard for inventory management.',
 'React.js, Redux, Node.js, Express.js, MongoDB',
 'https://github.com/yourusername/ecommerce-app',
 'https://ecommerce-demo.vercel.app',
 '/uploads/project3.jpg'),

('Real-Time Chat Application',
 'A real-time messaging application supporting private and group chats, built using Socket.io with a Node.js backend and React frontend.',
 'React.js, Node.js, Socket.io, Express.js',
 'https://github.com/yourusername/chat-app',
 'https://chat-app-demo.vercel.app',
 '/uploads/project4.jpg');

-- =====================================================
-- Sample Data: contacts
-- =====================================================
INSERT INTO contacts (name, email, subject, message) VALUES
('John Doe', 'john.doe@example.com', 'Collaboration Opportunity',
 'Hi, I came across your portfolio and I am impressed with your projects. I would like to discuss a potential collaboration.'),
('Jane Smith', 'jane.smith@example.com', 'Job Opportunity',
 'Hello, we have an opening for a Full Stack Developer role at our company and think you would be a great fit. Please let me know if you are interested.');

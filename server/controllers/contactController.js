// server/controllers/contactController.js
// Business logic for contact-form related requests

const ContactModel = require('../models/contactModel');

// Simple email format check
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// POST /api/contact
exports.submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const errors = [];

    if (!name || name.trim() === '') errors.push('Name is required.');
    if (!email || email.trim() === '') errors.push('Email is required.');
    else if (!isValidEmail(email)) errors.push('Email format is invalid.');
    if (!subject || subject.trim() === '') errors.push('Subject is required.');
    if (!message || message.trim() === '') errors.push('Message is required.');

    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed.', errors });
    }

    const newContact = await ContactModel.create({ name, email, subject, message });
    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully!',
      data: newContact
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/contact
exports.getAllContacts = async (req, res, next) => {
  try {
    const contacts = await ContactModel.getAll();
    res.status(200).json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    next(error);
  }
};

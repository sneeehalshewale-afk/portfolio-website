// server/routes/contactRoutes.js
// Defines all /api/contact endpoints

const express = require('express');
const router = express.Router();
const { submitContact, getAllContacts } = require('../controllers/contactController');

router.post('/', submitContact);
router.get('/', getAllContacts);

module.exports = router;

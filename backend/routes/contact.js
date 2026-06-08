const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// Route POST /api/contact to the sendContactInquiry controller
router.post('/', contactController.sendContactInquiry);

module.exports = router;

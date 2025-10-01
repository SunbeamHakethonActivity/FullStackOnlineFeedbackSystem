const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/api/templates', adminController.createTemplate);

module.exports = router;

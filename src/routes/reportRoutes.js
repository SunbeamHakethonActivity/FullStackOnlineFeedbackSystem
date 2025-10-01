const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/api/reports/:scheduleId', reportController.getReport);

module.exports = router;

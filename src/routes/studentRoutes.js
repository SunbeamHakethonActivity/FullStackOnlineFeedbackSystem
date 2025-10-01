const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/api/feedback/student/active', studentController.getActiveFeedbacks);
router.post('/api/feedback/:scheduleId/submit', studentController.submitFeedback);

module.exports = router;

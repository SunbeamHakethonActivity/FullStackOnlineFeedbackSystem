const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');

router.post('/api/feedback/schedule', teacherController.scheduleFeedback);
router.put('/api/feedback/:scheduleId/close', teacherController.closeFeedback);

module.exports = router;

const studentService = require('../services/studentService');

exports.getActiveFeedbacks = async (req, res) => {
  const studentId = req.body.studentId; 
  try {
    const feedbacks = await studentService.getActiveFeedbacks(studentId);
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.submitFeedback = async (req, res) => {
  const { scheduleId, studentId, comments, answers } = req.body;
  if (!scheduleId || !studentId || !answers || !Array.isArray(answers)) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  try {
    const submissionId = await studentService.submitFeedback(scheduleId, studentId, comments, answers);
    res.status(201).json({ success: true, submissionId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

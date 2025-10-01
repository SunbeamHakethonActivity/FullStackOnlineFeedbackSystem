const teacherService = require('../services/teacherService');

exports.scheduleFeedback = async (req, res) => {
  const { templateId, batchId, startDate, endDate, scheduledBy } = req.body;
  try {
    const scheduleId = await teacherService.scheduleFeedback(templateId, batchId, startDate, endDate, scheduledBy);
    res.status(201).json({ success: true, scheduleId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.closeFeedback = async (req, res) => {
  const { scheduleId } = req.params;
  try {
    const affected = await teacherService.closeFeedback(scheduleId);
    if (affected === 0) return res.status(404).json({ error: 'Feedback not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

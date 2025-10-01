const reportService = require('../services/reportService');

exports.getReport = async (req, res) => {
  const { scheduleId } = req.params;
  try {
    const report = await reportService.getReport(scheduleId);
    res.json(report);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

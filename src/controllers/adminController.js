const adminService = require('../services/adminService');

exports.createTemplate = async (req, res) => {
  const { templateName, createdBy, questions } = req.body;
  if (!templateName || !createdBy || !questions || !Array.isArray(questions)) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  try {
    const templateId = await adminService.createTemplate(templateName, createdBy, questions);
    res.status(201).json({ success: true, templateId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

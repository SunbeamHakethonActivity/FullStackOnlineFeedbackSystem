const pool = require('../config/db');

exports.scheduleFeedback = async (templateId, batchId, startDate, endDate, scheduledBy) => {
  const [res] = await pool.query(
    'INSERT INTO scheduled_feedbacks (template_id, batch_id, start_date, end_date, status, scheduled_by) VALUES (?, ?, ?, ?, "active", ?)',
    [templateId, batchId, startDate, endDate, scheduledBy]
  );
  return res.insertId;
};

exports.closeFeedback = async (scheduleId) => {
  const [res] = await pool.query(
    'UPDATE scheduled_feedbacks SET status="closed" WHERE schedule_id=?',
    [scheduleId]
  );
  return res.affectedRows;
};

const pool = require('../config/db');

exports.getReport = async (scheduleId) => {
  const [questions] = await pool.query(
    `SELECT tq.question_id, tq.question_text,
      SUM(CASE WHEN sa.rating=4 THEN 1 ELSE 0 END) AS Excellent,
      SUM(CASE WHEN sa.rating=3 THEN 1 ELSE 0 END) AS Good,
      SUM(CASE WHEN sa.rating=2 THEN 1 ELSE 0 END) AS Satisfactory,
      SUM(CASE WHEN sa.rating=1 THEN 1 ELSE 0 END) AS Poor,
      AVG(sa.rating) AS avg_rating
     FROM template_questions tq
     JOIN submission_answers sa ON tq.question_id = sa.question_id
     JOIN feedback_submissions fs ON sa.submission_id = fs.submission_id
     WHERE fs.schedule_id = ?
     GROUP BY tq.question_id`,
    [scheduleId]
  );

  const [overall] = await pool.query(
    `SELECT AVG(sa.rating) AS overall_avg
     FROM submission_answers sa
     JOIN feedback_submissions fs ON sa.submission_id = fs.submission_id
     WHERE fs.schedule_id = ?`,
    [scheduleId]
  );

  return { questions, overallAvg: overall[0].overall_avg };
};

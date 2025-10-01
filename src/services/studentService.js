const pool = require('../config/db');

exports.getActiveFeedbacks = async (studentId) => {
  const [rows] = await pool.query(
    `SELECT sf.schedule_id, ft.template_name, sf.start_date, sf.end_date
     FROM scheduled_feedbacks sf
     JOIN feedback_templates ft ON sf.template_id = ft.template_id
     WHERE sf.status='active'`
  );
  return rows;
};

exports.submitFeedback = async (scheduleId, studentId, comments, answers) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [submission] = await conn.query(
      'INSERT INTO feedback_submissions (schedule_id, student_id, comments) VALUES (?, ?, ?)',
      [scheduleId, studentId, comments]
    );
    const submissionId = submission.insertId;

    for (let a of answers) {
      await conn.query(
        'INSERT INTO submission_answers (submission_id, question_id, rating) VALUES (?, ?, ?)',
        [submissionId, a.questionId, a.rating]
      );
    }

    await conn.commit();
    return submissionId;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

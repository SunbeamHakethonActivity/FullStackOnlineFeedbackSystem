const pool = require('../config/db');

exports.createTemplate = async (templateName, createdBy, questions) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [template] = await conn.query(
      'INSERT INTO feedback_templates (template_name, created_by) VALUES (?, ?)',
      [templateName, createdBy]
    );
    const templateId = template.insertId;

    for (let q of questions) {
      await conn.query(
        'INSERT INTO template_questions (template_id, question_text) VALUES (?, ?)',
        [templateId, q]
      );
    }

    await conn.commit();
    return templateId;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

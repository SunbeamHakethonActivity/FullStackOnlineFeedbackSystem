const pool = require('../config/db');

exports.createUser = async (name, email, password, role) => {
  const [res] = await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [name, email, password, role]
  );
  return res.insertId;
};

exports.getAllUsers = async () => {
  const [rows] = await pool.query('SELECT user_id, name, email, role FROM users');
  return rows;
};

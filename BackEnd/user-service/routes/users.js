// Import packages
const express = require('express');
const db = require('../database');
const utils = require('../utils');
const config = require('../config');
const jwt = require('jsonwebtoken');

const router = express.Router();

/*
  User routes:
    - POST /login
    - POST /forgot-password
*/

// =============================
// LOGIN
// =============================
router.post('/login', (request, response) => {
  const { email, password } = request.body;

  const statement = `
    SELECT user_id, name, role 
    FROM users 
    WHERE email = ? AND password_hash = ?
  `;

  db.pool.query(
    statement,
    [email, utils.encryptPassword(password)],
    (error, users) => {
      if (error) {
        response.send(utils.createError(error));
      } else if (users.length === 0) {
        response.send(utils.createError('Invalid email or password'));
      } else {
        const { user_id, name, role } = users[0];

        const payload = { id: user_id, name, role };

        try {
          const token = jwt.sign(payload, config.secret, { expiresIn: '1h' });
          response.send(
            utils.createSuccess({
              token,
              name,
              role,
            })
          );
        } catch (err) {
          response.send(utils.createError(err));
        }
      }
    }
  );
});

// =============================
// FORGOT PASSWORD
// =============================
router.post('/forgot-password', (request, response) => {
  const { email } = request.body;

  const statement = `SELECT user_id, name FROM users WHERE email = ?`;

  db.pool.execute(statement, [email], (error, users) => {
    if (error) {
      response.send(utils.createError(error));
    } else if (users.length === 0) {
      response.send(utils.createError('User does not exist'));
    } else {
      const user = users[0];

      // 🔹 Here you can integrate your mailer / notification service
      // For now, just simulate success
      response.send(utils.createSuccess('Password reset link sent to your email'));
    }
  });
});

module.exports = router;

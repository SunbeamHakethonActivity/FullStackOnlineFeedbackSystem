const userService = require('../services/userService');

exports.createUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  const userId = await userService.createUser(name, email, password, role);
  res.json({ success: true, userId });
};

exports.getAllUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};


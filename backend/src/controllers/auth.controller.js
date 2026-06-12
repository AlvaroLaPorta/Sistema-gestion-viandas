const authService = require('../services/auth.service');

const login = async (req, res) => {
  const data = await authService.login(req.body);
  res.json(data);
};

module.exports = {
  login
};

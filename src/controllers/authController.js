const authService = require('../services/authService');
const { registerSchema, loginSchema } = require('../validators/authValidator');

async function register(req, res) {
  const data = registerSchema.parse(req.body);
  const user = await authService.register(data);
  res.status(201).json(user);
}

async function login(req, res) {
  res.json(await authService.login(loginSchema.parse(req.body)));
}

module.exports = { register, login };
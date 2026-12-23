const authService = require('../services/authService');
const { registerSchema, loginSchema } = require('../validators/authValidator');

async function register(req, res) {
  const data = registerSchema.parse(req.body); // confere os dados
  const user = await authService.register(data);
  res.status(201).json(user);
}

async function login(req, res) {
  // confere os dados, faz o login e devolve o token
  res.json(await authService.login(loginSchema.parse(req.body)));
}

module.exports = { register, login };
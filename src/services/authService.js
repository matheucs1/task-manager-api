const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const prisma = require('../config/database'); // acesso ao banco
const AppError = require('../utils/AppError');

async function register({ name, email, password }) {
  // Embaralha a senha. A senha verdadeira nunca é salva.
  const hash = await bcrypt.hash(password, 10);

  try {
    return await prisma.user.create({
      data: { name, email, password: hash },
      // escolhe o que devolver (a senha fica de fora)
      select: { id: true, name: true, email: true, createdAt: true },
    });
  } catch (error) {
    // P2002 = já existe alguém com esse e-mail (409 = conflito)
    if (error.code === 'P2002') throw new AppError(409, 'E-mail já cadastrado');
    throw error;
  }
}

async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user && (await bcrypt.compare(password, user.password));
  if (!valid) throw new AppError(401, 'E-mail ou senha incorretos');

  // Cria o token com o id do usuário, assinado com o segredo do .env.
  const token = jwt.sign({}, process.env.JWT_SECRET, {
    subject: String(user.id),
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
  return { token };
}

module.exports = { register, login };

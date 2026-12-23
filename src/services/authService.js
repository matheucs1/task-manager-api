const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const prisma = require('../config/database');
const AppError = require('../utils/AppError');

async function register({ name, email, password }) {
  const hash = await bcrypt.hash(password, 10);

  try {
    return await prisma.user.create({
      data: { name, email, password: hash },
      select: { id: true, name: true, email: true, createdAt: true },
    });
  } catch (error) {
    if (error.code === 'P2002') throw new AppError(409, 'E-mail já cadastrado');
    throw error;
  }
}

async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user && (await bcrypt.compare(password, user.password));
  if (!valid) throw new AppError(401, 'E-mail ou senha incorretos');

  const token = jwt.sign({}, process.env.JWT_SECRET, {
    subject: String(user.id),
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
  return { token };
}

module.exports = { register, login };

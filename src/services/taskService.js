//toda operação usa o userId, para ninguém mexer na tarefa dos outros.

const prisma = require('../config/database');
const AppError = require('../utils/AppError');

// Cria o erro de "não encontrei".
const notFound = () => new AppError(404, 'Tarefa não encontrada');

// Lista as tarefas do usuário, das mais novas para as mais antigas.
function list(userId, filters) {
  return prisma.task.findMany({
    where: { ...filters, userId },
    orderBy: { createdAt: 'desc' },
  });
}

function create(userId, data) {
  return prisma.task.create({ data: { ...data, userId } });
}

async function findById(userId, id) {
  const task = await prisma.task.findFirst({ where: { id, userId } });
  if (!task) throw notFound();
  return task;
}

async function update(userId, id, data) {
  try {
    return await prisma.task.update({ where: { id, userId }, data });
  } catch (error) {
    if (error.code === 'P2025') throw notFound();
    throw error;
  }
}

async function remove(userId, id) {
  const { count } = await prisma.task.deleteMany({ where: { id, userId } });
  if (count === 0) throw notFound();
}

module.exports = { list, create, findById, update, remove };
const { ZodError } = require('zod');
const AppError = require('../utils/AppError');

function errorMiddleware(error, req, res, next) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      error: 'Dados inválidos',
      details: error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    });
  }
  if (error instanceof AppError) {
    return res.status(error.status).json({ error: error.message });
  }
    if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido' });
  }
  console.error(error);
  res.status(500).json({ error: 'Erro interno do servidor' });
}

module.exports = errorMiddleware;
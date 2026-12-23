const { ZodError } = require('zod'); // erro gerado pela validação
const AppError = require('../utils/AppError');

// Precisa ter os 4 itens para o Express saber que trata erros.
function errorMiddleware(error, req, res, next) {
  // 1) Dados preenchidos errado: diz qual campo e por quê (400).
  if (error instanceof ZodError) {
    return res.status(400).json({
      error: 'Dados inválidos',
      details: error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    });
  }
  // 2) Erros que nós mesmos criamos (401, 404, 409...).
  if (error instanceof AppError) {
    return res.status(error.status).json({ error: error.message });
  }
  // 3) O texto enviado não é um JSON correto.
    if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido' });
  }
  // 4) Erro inesperado: mostra no terminal e não revela detalhes ao cliente.
  console.error(error);
  res.status(500).json({ error: 'Erro interno do servidor' });
}

module.exports = errorMiddleware;
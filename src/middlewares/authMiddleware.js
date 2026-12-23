const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

function authMiddleware(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');

  // Sem token: barra aqui (401 = não autenticado).
  if (scheme !== 'Bearer' || !token) throw new AppError(401, 'Token não informado');

  try {
    // Confere se o token é verdadeiro e se ainda não venceu.
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    req.userId = Number(payload.sub); // anota quem está logado
  } catch {
    throw new AppError(401, 'Token inválido ou expirado');
  }
  next();
}

module.exports = authMiddleware;
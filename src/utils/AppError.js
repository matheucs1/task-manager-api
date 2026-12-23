//um erro que leva junto o número da resposta.

class AppError extends Error {
  constructor(status, message) {
    super(message);// guarda o texto do erro
    this.status = status;// guarda o código, ex.: 404
  }
}

module.exports = AppError;
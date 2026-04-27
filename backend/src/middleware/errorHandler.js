export function errorHandler(error, _request, response, _next) {
  console.error(error);

  response.status(500).json({
    message: "Erro interno ao processar sua solicitação.",
  });
}

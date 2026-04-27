function isValidPhone(value) {
  const numbers = value.replace(/\D/g, "");
  return numbers.length >= 10;
}

export function validateLead(request, response, next) {
  const { nome, telefone, interesse } = request.body ?? {};

  if (!nome || typeof nome !== "string" || nome.trim().length < 2) {
    return response.status(400).json({
      message: "Informe um nome válido com pelo menos 2 caracteres.",
    });
  }

  if (!telefone || typeof telefone !== "string" || !isValidPhone(telefone)) {
    return response.status(400).json({
      message: "Informe um telefone válido com DDD.",
    });
  }

  if (interesse && typeof interesse !== "string") {
    return response.status(400).json({
      message: "O campo interesse precisa ser um texto.",
    });
  }

  next();
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedFields = new Set(["name", "email", "age"]);

function validateUser(input, { partial = false } = {}) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return ["O corpo da requisição deve ser um objeto JSON."];
  }

  const receivedFields = Object.keys(input);
  const userFields = receivedFields.filter((field) => allowedFields.has(field));
  const unknownFields = receivedFields.filter((field) => !allowedFields.has(field));

  if (unknownFields.length > 0) {
    errors.push(`Campos não permitidos: ${unknownFields.join(", ")}.`);
  }

  if (partial && userFields.length === 0) {
    errors.push("Informe ao menos um campo para atualização: name, email ou age.");
  }

  if (!partial && input.name === undefined) {
    errors.push("O campo name é obrigatório.");
  }

  if (!partial && input.email === undefined) {
    errors.push("O campo email é obrigatório.");
  }

  if (input.name !== undefined) {
    if (typeof input.name !== "string" || input.name.trim().length < 2) {
      errors.push("O campo name deve ser uma string com pelo menos 2 caracteres.");
    }
  }

  if (input.email !== undefined) {
    if (typeof input.email !== "string" || !emailPattern.test(input.email.trim())) {
      errors.push("O campo email deve conter um endereço válido.");
    }
  }

  if (input.age !== undefined) {
    if (!Number.isInteger(input.age) || input.age < 0 || input.age > 120) {
      errors.push("O campo age deve ser um número inteiro entre 0 e 120.");
    }
  }

  return errors;
}

function normalizeUser(input) {
  const normalized = {};

  if (input.name !== undefined) {
    normalized.name = input.name.trim();
  }

  if (input.email !== undefined) {
    normalized.email = input.email.trim().toLowerCase();
  }

  if (input.age !== undefined) {
    normalized.age = input.age;
  }

  return normalized;
}

module.exports = { validateUser, normalizeUser };


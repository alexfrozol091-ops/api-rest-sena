'use strict';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegistrationInput(input = {}) {
  const nombre = typeof input.nombre === 'string' ? input.nombre.trim() : '';
  const correo = typeof input.correo === 'string' ? input.correo.trim().toLowerCase() : '';
  const password = typeof input.password === 'string' ? input.password : '';

  if (!nombre || !correo || !password) {
    return { valid: false, message: 'Nombre, correo y contraseña son obligatorios.' };
  }
  if (nombre.length > 100) {
    return { valid: false, message: 'El nombre no puede superar 100 caracteres.' };
  }
  if (correo.length > 100 || !EMAIL_PATTERN.test(correo)) {
    return { valid: false, message: 'Ingresa un correo electrónico válido (máximo 100 caracteres).' };
  }
  if (password.length < 8) {
    return { valid: false, message: 'La contraseña debe tener mínimo 8 caracteres.' };
  }
  if (password.length > 72) {
    return { valid: false, message: 'La contraseña no puede superar 72 caracteres.' };
  }

  return { valid: true, data: { nombre, correo, password } };
}

function validateLoginInput(input = {}) {
  const correo = typeof input.correo === 'string' ? input.correo.trim().toLowerCase() : '';
  const password = typeof input.password === 'string' ? input.password : '';

  if (!correo || !password) {
    return { valid: false, message: 'Correo y contraseña son obligatorios.' };
  }
  if (correo.length > 100 || !EMAIL_PATTERN.test(correo)) {
    return { valid: false, message: 'El correo electrónico no tiene un formato válido.' };
  }
  if (password.length > 72) {
    return { valid: false, message: 'Credenciales no válidas.' };
  }

  return { valid: true, data: { correo, password } };
}

function extractBearerToken(authorizationHeader) {
  if (typeof authorizationHeader !== 'string') return null;
  const parts = authorizationHeader.trim().split(/\s+/);
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer' || !parts[1]) return null;
  return parts[1];
}

module.exports = {
  validateRegistrationInput,
  validateLoginInput,
  extractBearerToken
};

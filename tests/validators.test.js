'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  validateRegistrationInput,
  validateLoginInput,
  extractBearerToken
} = require('../src/utils/validators');

test('rechaza registro cuando faltan campos obligatorios', () => {
  const result = validateRegistrationInput({ nombre: 'Ana', correo: '', password: 'ClaveSegura123' });
  assert.equal(result.valid, false);
  assert.match(result.message, /obligatorios/i);
});

test('rechaza correo con formato inválido', () => {
  const result = validateRegistrationInput({ nombre: 'Ana', correo: 'ana-sin-arroba', password: 'ClaveSegura123' });
  assert.equal(result.valid, false);
  assert.match(result.message, /correo/i);
});

test('exige mínimo ocho caracteres para la contraseña nueva', () => {
  const result = validateRegistrationInput({ nombre: 'Ana', correo: 'ANA@example.com', password: '1234567' });
  assert.equal(result.valid, false);
  assert.match(result.message, /8 caracteres/i);
});

test('normaliza espacios y correo en un registro válido', () => {
  const result = validateRegistrationInput({ nombre: '  Ana Pérez  ', correo: ' ANA@EXAMPLE.COM ', password: 'ClaveSegura123' });
  assert.equal(result.valid, true);
  assert.deepEqual(result.data, {
    nombre: 'Ana Pérez',
    correo: 'ana@example.com',
    password: 'ClaveSegura123'
  });
});

test('valida datos mínimos de inicio de sesión', () => {
  const valid = validateLoginInput({ correo: 'ana@example.com', password: 'ClaveSegura123' });
  const invalid = validateLoginInput({ correo: 'ana@example.com', password: '' });
  assert.equal(valid.valid, true);
  assert.equal(invalid.valid, false);
});

test('extrae un token Bearer correctamente', () => {
  assert.equal(extractBearerToken('Bearer abc.def.ghi'), 'abc.def.ghi');
  assert.equal(extractBearerToken('bearer abc.def.ghi'), 'abc.def.ghi');
});

test('rechaza encabezados de autorización ausentes o mal formados', () => {
  assert.equal(extractBearerToken(undefined), null);
  assert.equal(extractBearerToken('abc.def.ghi'), null);
  assert.equal(extractBearerToken('Basic abc'), null);
  assert.equal(extractBearerToken('Bearer token extra'), null);
});

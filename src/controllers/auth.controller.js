'use strict';

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {
  validateRegistrationInput,
  validateLoginInput
} = require('../utils/validators');

function createAuthController({ pool, jwtSecret, jwtExpiresIn = '1h', saltRounds = 10 }) {
  if (!pool || typeof pool.execute !== 'function') {
    throw new Error('Se requiere un pool de base de datos válido.');
  }
  if (!jwtSecret) {
    throw new Error('No se configuró JWT_SECRET.');
  }

  async function register(req, res) {
    const validation = validateRegistrationInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ mensaje: validation.message });
    }

    const { nombre, correo, password } = validation.data;

    try {
      const [existingUsers] = await pool.execute(
        'SELECT id FROM usuarios WHERE correo = ? LIMIT 1',
        [correo]
      );

      if (existingUsers.length > 0) {
        return res.status(409).json({ mensaje: 'Ya existe una cuenta con ese correo.' });
      }

      const passwordHash = await bcrypt.hash(password, saltRounds);
      const [result] = await pool.execute(
        'INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)',
        [nombre, correo, passwordHash]
      );

      return res.status(201).json({
        mensaje: 'Usuario registrado correctamente.',
        usuario: { id: result.insertId, nombre, correo }
      });
    } catch (error) {
      // El índice UNIQUE también protege ante dos registros simultáneos.
      if (error && error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ mensaje: 'Ya existe una cuenta con ese correo.' });
      }
      console.error('Error al registrar usuario:', error.message);
      return res.status(500).json({ mensaje: 'No fue posible registrar el usuario.' });
    }
  }

  async function login(req, res) {
    const validation = validateLoginInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ mensaje: validation.message });
    }

    const { correo, password } = validation.data;

    try {
      const [users] = await pool.execute(
        'SELECT id, nombre, correo, password FROM usuarios WHERE correo = ? LIMIT 1',
        [correo]
      );

      if (users.length === 0) {
        return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos.' });
      }

      const user = users[0];
      const passwordMatches = await bcrypt.compare(password, user.password);
      if (!passwordMatches) {
        return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos.' });
      }

      const token = jwt.sign(
        { correo: user.correo },
        jwtSecret,
        { subject: String(user.id), expiresIn: jwtExpiresIn }
      );

      return res.status(200).json({
        mensaje: 'Inicio de sesión exitoso.',
        token,
        usuario: { id: user.id, nombre: user.nombre, correo: user.correo }
      });
    } catch (error) {
      console.error('Error al iniciar sesión:', error.message);
      return res.status(500).json({ mensaje: 'No fue posible iniciar sesión.' });
    }
  }

  function profile(req, res) {
    return res.status(200).json({
      mensaje: 'Perfil consultado correctamente.',
      usuario: {
        id: Number(req.auth.sub),
        correo: req.auth.correo
      }
    });
  }

  return { register, login, profile };
}

module.exports = { createAuthController };

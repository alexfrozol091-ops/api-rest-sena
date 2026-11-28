'use strict';

const jwt = require('jsonwebtoken');
const { extractBearerToken } = require('../utils/validators');

function authenticateToken(jwtSecret) {
  return (req, res, next) => {
    const token = extractBearerToken(req.get('Authorization'));
    if (!token) {
      return res.status(401).json({ mensaje: 'Debes enviar un token con el formato Bearer.' });
    }

    try {
      req.auth = jwt.verify(token, jwtSecret);
      return next();
    } catch (error) {
      return res.status(401).json({ mensaje: 'Token inválido o vencido.' });
    }
  };
}

module.exports = { authenticateToken };

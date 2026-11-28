'use strict';

const express = require('express');
const { createAuthRouter } = require('./routes/auth.routes');

function createApp({ pool, jwtSecret, jwtExpiresIn = '1h', saltRounds = 10 }) {
  if (!jwtSecret || String(jwtSecret).length < 32) {
    throw new Error('JWT_SECRET debe tener al menos 32 caracteres.');
  }

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '10kb' }));

  app.get('/api/health', (req, res) => {
    res.status(200).json({ estado: 'activo', servicio: 'API Componentes PC' });
  });

  app.use('/api', createAuthRouter({ pool, jwtSecret, jwtExpiresIn, saltRounds }));

  app.use((req, res) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada.' });
  });

  app.use((error, req, res, next) => {
    if (error && error.type === 'entity.parse.failed') {
      return res.status(400).json({ mensaje: 'El cuerpo de la solicitud no contiene JSON válido.' });
    }
    console.error('Error no controlado:', error && error.message ? error.message : error);
    return res.status(500).json({ mensaje: 'Ocurrió un error interno del servidor.' });
  });

  return app;
}

module.exports = { createApp };

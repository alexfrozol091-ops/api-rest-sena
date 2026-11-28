'use strict';

const express = require('express');
const { createAuthController } = require('../controllers/auth.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

function createAuthRouter({ pool, jwtSecret, jwtExpiresIn, saltRounds }) {
  const router = express.Router();
  const controller = createAuthController({ pool, jwtSecret, jwtExpiresIn, saltRounds });

  router.post('/registro', controller.register);
  router.post('/login', controller.login);
  router.get('/perfil', authenticateToken(jwtSecret), controller.profile);

  return router;
}

module.exports = { createAuthRouter };

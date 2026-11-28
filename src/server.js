'use strict';

require('dotenv').config();

const { createDatabasePool } = require('./config/database');
const { createApp } = require('./app');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const JWT_SECRET = process.env.JWT_SECRET || '';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';
const BCRYPT_SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

if (JWT_SECRET.length < 32 || JWT_SECRET.startsWith('CAMBIAR_POR_')) {
  console.error('Configuración inválida: JWT_SECRET debe tener al menos 32 caracteres. Revisa el archivo .env.');
  process.exit(1);
}
if (!Number.isInteger(BCRYPT_SALT_ROUNDS) || BCRYPT_SALT_ROUNDS < 10 || BCRYPT_SALT_ROUNDS > 14) {
  console.error('Configuración inválida: BCRYPT_SALT_ROUNDS debe ser un entero entre 10 y 14.');
  process.exit(1);
}

const pool = createDatabasePool();
const app = createApp({
  pool,
  jwtSecret: JWT_SECRET,
  jwtExpiresIn: JWT_EXPIRES_IN,
  saltRounds: BCRYPT_SALT_ROUNDS
});

async function startServer() {
  try {
    await pool.query('SELECT 1');
    const server = app.listen(PORT, HOST, () => {
      console.log(`API Componentes PC disponible en http://${HOST}:${PORT}`);
    });

    const shutdown = (signal) => {
      console.log(`\nSeñal ${signal} recibida. Cerrando el servidor...`);
      server.close(async () => {
        await pool.end();
        process.exit(0);
      });
    };

    process.once('SIGINT', () => shutdown('SIGINT'));
    process.once('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('No fue posible iniciar la API. Verifica MySQL y las variables DB_*:', error.message);
    await pool.end();
    process.exit(1);
  }
}

startServer();

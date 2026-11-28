# API Componentes PC – versión mejorada

API REST para gestionar registro, inicio de sesión y consulta del perfil de usuarios. Esta versión organiza el código por responsabilidades y refuerza validación, manejo de errores y configuración segura.

## Requisitos

- Node.js 18 o superior.
- MySQL 8 o MariaDB compatible.
- npm.

## Instalación

1. Crear la base de datos y la tabla ejecutando `database/01_schema.sql` en MySQL/MariaDB.
2. Abrir una terminal en la carpeta del proyecto e instalar dependencias:

   ```bash
   npm install
   ```

3. Copiar `.env.example` como `.env` y configurar host, puerto, usuario, contraseña y base de datos.
4. Cambiar `JWT_SECRET` por una cadena aleatoria propia de al menos 32 caracteres. No compartir ni subir `.env` al repositorio.
5. Iniciar el servidor:

   ```bash
   npm start
   ```

6. Consultar `GET http://localhost:3000/api/health` para verificar que la API responde.

## Pruebas

```bash
npm test
```

Las pruebas incluidas usan el ejecutor de pruebas nativo de Node.js y cubren validaciones de registro/login y lectura del encabezado Bearer. Para pruebas funcionales con base de datos se debe seguir `docs/pruebas_manuales.md` y conservar capturas de Postman.

Para las pruebas HTTP, abre Postman, importa `docs/Componentes-PC-API.postman_collection.json`, ajusta las variables `baseUrl`, `correoPrueba` y `passwordPrueba`, y ejecuta las solicitudes en orden. Utiliza un correo de prueba que no esté registrado previamente. La colección guarda el token de login en una variable de colección para la solicitud de perfil.

## Endpoints

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/health` | Verifica que el servicio responde. | Público |
| POST | `/api/registro` | Registra un usuario. | Público |
| POST | `/api/login` | Valida credenciales y devuelve JWT. | Público |
| GET | `/api/perfil` | Consulta los datos básicos asociados al token. | Requiere Bearer JWT |

### Registro – POST `/api/registro`

```json
{
  "nombre": "Usuario de prueba",
  "correo": "prueba@example.com",
  "password": "ClaveSegura123"
}
```

La contraseña nueva debe tener entre 8 y 72 caracteres. El correo se almacena normalizado en minúsculas.

### Login – POST `/api/login`

```json
{
  "correo": "prueba@example.com",
  "password": "ClaveSegura123"
}
```

La respuesta exitosa contiene un token JWT. No compartas el token en capturas públicas.

### Perfil – GET `/api/perfil`

Enviar el encabezado:

```text
Authorization: Bearer <token_recibido_en_login>
```

## Estructura

```text
src/
  app.js
  server.js
  config/database.js
  controllers/auth.controller.js
  middlewares/auth.middleware.js
  routes/auth.routes.js
  utils/validators.js
database/
  01_schema.sql
  02_auditoria_claves.sql
tests/
  validators.test.js
docs/
  plan_calidad.md
  pruebas_manuales.md
```

## Consideraciones sobre la base de datos anterior

El archivo de respaldo recibido durante el trabajo contiene algunas contraseñas almacenadas como texto plano y otras que parecen hashes bcrypt. No uses ese respaldo directamente en una instalación nueva. Si debes conservar usuarios existentes, ejecuta `database/02_auditoria_claves.sql` para identificar registros que requieren restablecimiento. El script no muestra contraseñas ni las modifica.

## Alcance de calidad

La documentación `docs/plan_calidad.md` registra buenas prácticas, proceso personal de desarrollo, instrumentos de revisión y criterios de aceptación para la evidencia GA11-220501098-AA1-EV02. Las pruebas funcionales con el motor de base de datos deben ejecutarse y documentarse en el equipo local antes de afirmar que todos los criterios están aprobados.

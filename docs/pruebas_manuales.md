# Guía de pruebas funcionales manuales

## Preparación

1. Crear la base de datos ejecutando `database/01_schema.sql` en MySQL o MariaDB.
2. Copiar `.env.example` como `.env` y ajustar la conexión local.
3. Definir un `JWT_SECRET` propio y aleatorio de al menos 32 caracteres.
4. Ejecutar `npm install`, `npm test` y luego `npm start`.
5. Confirmar que `GET http://localhost:3000/api/health` responde con HTTP 200.

## Casos de prueba sugeridos

| ID | Solicitud | Datos / condición | Resultado esperado |
|---|---|---|---|
| CP-01 | POST `/api/registro` | Nombre, correo válido y clave de 8 o más caracteres | HTTP 201; usuario creado sin devolver la clave |
| CP-02 | POST `/api/registro` | Campos incompletos | HTTP 400; mensaje de validación |
| CP-03 | POST `/api/registro` | Correo ya registrado | HTTP 409; no duplica la cuenta |
| CP-04 | POST `/api/registro` | Clave de menos de 8 caracteres | HTTP 400; informa longitud mínima |
| CP-05 | POST `/api/login` | Credenciales correctas | HTTP 200; token JWT y datos públicos del usuario |
| CP-06 | POST `/api/login` | Correo o clave incorrectos | HTTP 401; mensaje genérico |
| CP-07 | GET `/api/perfil` | Sin encabezado Authorization | HTTP 401; acceso no autorizado |
| CP-08 | GET `/api/perfil` | `Authorization: Bearer <token>` válido | HTTP 200; información básica del token |
| CP-09 | GET `/api/perfil` | Token inválido o vencido | HTTP 401; acceso rechazado |
| CP-10 | Cualquier ruta inexistente | URL no implementada | HTTP 404; mensaje de ruta no encontrada |

## Ejemplos de cuerpos JSON

Registro:

```json
{
  "nombre": "Usuario de prueba",
  "correo": "prueba@example.com",
  "password": "ClaveSegura123"
}
```

Inicio de sesión:

```json
{
  "correo": "prueba@example.com",
  "password": "ClaveSegura123"
}
```

Consulta del perfil: copiar el token recibido en el login y enviarlo en el encabezado `Authorization` como `Bearer <token>`.

## Registro de resultados

Diligenciar la fecha, resultado real, evidencia (captura de Postman) y observaciones por cada caso antes de entregar. No marcar una prueba como aprobada hasta ejecutarla en el entorno local.

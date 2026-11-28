# Arquitectura lógica

```text
Cliente (Postman / aplicación)
          |
          v
     Express API
          |
          +---- GET /api/health
          |
          +---- /api/registro ----> Auth Controller ----> Validadores
          |                                  |
          |                                  +----> bcrypt ----> MySQL
          |
          +---- /api/login --------> Auth Controller ----> MySQL
          |                                  |
          |                                  +----> bcrypt compare
          |                                  +----> JWT sign
          |
          +---- /api/perfil -------> Auth Middleware ----> JWT verify
                                             |
                                             v
                                      Auth Controller
```

La aplicación separa el arranque del servidor (`server.js`) de la configuración HTTP (`app.js`). La conexión a MySQL se centraliza en un pool y se inyecta al controlador. La autenticación se concentra en un middleware reutilizable.

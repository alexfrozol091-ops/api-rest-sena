# Plan de calidad del software – API Componentes PC

## 1. Propósito y alcance

Definir prácticas e instrumentos para mejorar y comprobar la calidad de la API REST del proyecto Componentes PC. El alcance cubre registro, autenticación mediante JWT y consulta del perfil del usuario. La propuesta toma como referencia características de calidad del producto de ISO/IEC 25010 y prácticas de desarrollo seguro; no constituye una certificación ni afirma conformidad completa con una norma.

## 2. Criterios de calidad adoptados

| Característica | Aplicación al proyecto | Evidencia / instrumento |
|---|---|---|
| Adecuación funcional | Los endpoints cumplen los resultados previstos y responden con códigos HTTP coherentes. | Matriz de casos de prueba funcionales. |
| Seguridad | Contraseñas nuevas con bcrypt; JWT fuera del código fuente; rutas protegidas con Bearer; consultas SQL parametrizadas. | Revisión de código y pruebas de autenticación/autorización. |
| Fiabilidad | Manejo de errores de base de datos, datos duplicados y JSON inválido; cierre ordenado del servicio. | Pruebas negativas y registro de incidencias. |
| Mantenibilidad | Separación en rutas, controladores, middleware, configuración y utilidades; nombres consistentes. | Lista de revisión de estructura y cambios. |
| Compatibilidad | Uso de Node.js y MySQL/MariaDB con configuración externa y dependencias declaradas. | Verificación de instalación y ejecución local. |

## 3. Buenas prácticas seleccionadas

1. **Separación de responsabilidades:** la lógica de rutas, controladores, autenticación, configuración y validaciones se organiza en módulos independientes.
2. **Validación de entradas:** se verifican campos obligatorios, formato de correo, longitudes y tipos antes de consultar la base de datos.
3. **Protección de credenciales:** se almacenan hashes bcrypt y no contraseñas en texto plano; el secreto JWT se lee desde `.env` y no se versiona.
4. **Consultas parametrizadas:** todos los valores variables enviados a SQL se transmiten mediante parámetros.
5. **Principio de mínima exposición:** el API no devuelve el hash de la contraseña; el login emplea un mensaje genérico para credenciales incorrectas.
6. **Pruebas repetibles:** validaciones unitarias automáticas se ejecutan con `npm test`; adicionalmente se definen pruebas manuales de endpoints.
7. **Gestión de errores:** respuestas HTTP diferenciadas para validaciones, duplicados, falta de autenticación, rutas inexistentes y fallos internos.
8. **Configuración reproducible:** `.env.example`, `.gitignore` y README describen los parámetros de instalación sin publicar secretos.

## 4. Proceso personal de desarrollo aplicado

| Etapa | Actividad realizada en esta mejora | Registro a conservar |
|---|---|---|
| 1. Planificación | Se delimitaron los endpoints y se identificaron riesgos del código de partida. | Lista de requerimientos y riesgos. |
| 2. Diseño | Se definió una arquitectura modular y la política de validación/autenticación. | Diagrama o árbol de carpetas y decisiones técnicas. |
| 3. Implementación | Se separaron capas, se externalizó la configuración y se reforzó la gestión de errores. | Historial de commits y revisión del código. |
| 4. Pruebas | Se añadieron pruebas unitarias de validación y guía de casos funcionales. | Salida real de `npm test` y capturas de Postman. |
| 5. Revisión | Se establecieron criterios de aceptación y observación de resultados. | Lista de chequeo diligenciada. |
| 6. Mejora | Se documentó la revisión pendiente de cuentas antiguas con contraseñas no cifradas. | Resultado de auditoría de cuentas y plan de restablecimiento. |

## 5. Instrumento de revisión de código

| Ítem | Pregunta de control | Estado al preparar esta versión |
|---|---|---|
| RC-01 | ¿La lógica está separada por responsabilidades? | Implementado en la estructura propuesta. |
| RC-02 | ¿Se validan los datos antes de procesarlos? | Implementado; cubierto por pruebas unitarias. |
| RC-03 | ¿Las consultas SQL están parametrizadas? | Implementado. |
| RC-04 | ¿Las contraseñas nuevas se almacenan con hash? | Implementado con bcrypt. |
| RC-05 | ¿El secreto JWT está fuera del repositorio? | Implementado mediante `.env` y `.gitignore`; configurar localmente. |
| RC-06 | ¿Se evita enviar el hash al cliente? | Implementado en las respuestas de registro y login. |
| RC-07 | ¿Se manejan errores y rutas inexistentes? | Implementado en la aplicación. |
| RC-08 | ¿Se ejecutaron pruebas en el entorno del aprendiz? | Pendiente de ejecución local y captura de evidencia. |
| RC-09 | ¿Se verificaron los datos antiguos importados? | Pendiente: ejecutar `02_auditoria_claves.sql`. |

## 6. Criterios de aceptación

- Un registro válido crea un usuario y guarda un hash, nunca la contraseña original.
- Un registro inválido no crea registros en la base de datos.
- Un correo duplicado se rechaza sin duplicar filas.
- El login correcto genera un JWT con vencimiento definido.
- La ruta `/api/perfil` rechaza solicitudes sin token, con token mal formado, inválido o vencido.
- Las respuestas de la API no incluyen contraseñas ni hashes.
- Las pruebas unitarias automatizadas terminan sin fallos.
- Los resultados de pruebas funcionales se documentan con capturas del entorno real.

## 7. Riesgos y acciones pendientes

- **Cuentas anteriores con contraseñas en texto plano:** el respaldo recibido contiene registros que no presentan formato bcrypt. Ejecutar el script de auditoría y aplicar un proceso de restablecimiento de contraseña a las cuentas que lo requieran. No importar ese respaldo indiscriminadamente en una instalación nueva.
- **Configuración local:** completar `.env` con los datos reales del equipo; nunca subirlo a Git.
- **Pruebas de integración:** las pruebas automáticas incluidas cubren validaciones puras. Se deben ejecutar además los casos manuales con MySQL/MariaDB y Postman.
- **Control de versiones:** registrar los cambios mediante commits claros y conservar capturas del repositorio actualizado.

## 8. Resultado esperado

Una API más organizada, con mejores controles de entrada, manejo más seguro de credenciales, configuración externa y una base reproducible para comprobar calidad mediante pruebas y registros. La evaluación final depende de ejecutar y documentar las pruebas pendientes en el equipo local.

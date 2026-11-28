-- Consulta de auditoría: no muestra ni modifica el contenido de las contraseñas.
-- Clasifica las cuentas que parecen tener un hash bcrypt frente a las que requieren revisión.
USE componentes_pc;

SELECT
  id,
  nombre,
  correo,
  CASE
    WHEN password LIKE '$2a$%' OR password LIKE '$2b$%' OR password LIKE '$2y$%'
      THEN 'HASH_BCRYPT_DETECTADO'
    ELSE 'REQUIERE_RESTABLECIMIENTO_DE_CLAVE'
  END AS estado_clave
FROM usuarios
ORDER BY id;

-- No se recomienda convertir contraseñas de texto plano en hashes automáticamente,
-- porque no se debe volver a conocer ni reutilizar la contraseña original.
-- Las cuentas señaladas deben pasar por un procedimiento de restablecimiento.

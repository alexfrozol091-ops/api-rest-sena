CREATE DATABASE componentes_pc;

USE componentes_pc;

CREATE TABLE usuarios (
 id INT AUTO_INCREMENT PRIMARY KEY,
 nombre VARCHAR(100),
 correo VARCHAR(100) UNIQUE,
 password VARCHAR(255)
);
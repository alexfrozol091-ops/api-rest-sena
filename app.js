const conexion = require('./db');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

app.use(express.json());


// ======================
// REGISTRO
// ======================

app.post('/api/registro', (req, res) => {

    const { nombre, correo, password } = req.body;

    // Validar campos
    if (!nombre || !correo || !password) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    // Validar contraseña
    if (password.length < 6) {
        return res.status(400).json({
            mensaje: 'La contraseña debe tener mínimo 6 caracteres'
        });
    }

    // Verificar si usuario existe
    const verificarSql = 'SELECT * FROM usuarios WHERE correo = ?';

    conexion.query(verificarSql, [correo], (error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error del servidor'
            });
        }

        if (resultados.length > 0) {
            return res.status(400).json({
                mensaje: 'El usuario ya existe'
            });
        }

        // Encriptar contraseña
        const passwordHash = bcrypt.hashSync(password, 10);

        // Insertar usuario
        const insertSql = 'INSERT INTO usuarios(nombre, correo, password) VALUES (?, ?, ?)';

        conexion.query(insertSql, [nombre, correo, passwordHash], (error, resultado) => {

            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al registrar usuario'
                });
            }

            res.status(201).json({
                mensaje: 'Usuario registrado correctamente'
            });

        });

    });

});


// ======================
// LOGIN
// ======================

app.post('/api/login', (req, res) => {

    const { correo, password } = req.body;

    // Validar campos
    if (!correo || !password) {
        return res.status(400).json({
            mensaje: 'Correo y contraseña obligatorios'
        });
    }

    // Buscar usuario
    const sql = 'SELECT * FROM usuarios WHERE correo = ?';

    conexion.query(sql, [correo], (error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error del servidor'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        const usuario = resultados[0];

        // Comparar contraseña
        const passwordCorrecta = bcrypt.compareSync(password, usuario.password);

        if (!passwordCorrecta) {
            return res.status(401).json({
                mensaje: 'Contraseña incorrecta'
            });
        }

        // Crear token JWT
        const token = jwt.sign(
            {
                id: usuario.id,
                correo: usuario.correo
            },
            'secreto_jwt',
            {
                expiresIn: '1h'
            }
        );

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo
            }
        });

    });

});


// ======================
// RUTA PROTEGIDA
// ======================

app.get('/api/perfil', (req, res) => {

    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({
            mensaje: 'Acceso denegado'
        });
    }

    try {

        const verificar = jwt.verify(token, 'secreto_jwt');

        res.json({
            mensaje: 'Ruta protegida',
            usuario: verificar
        });

    } catch (error) {

        res.status(401).json({
            mensaje: 'Token inválido'
        });

    }

});


// ======================
// SERVIDOR
// ======================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
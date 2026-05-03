import express from 'express'
import bodyParser from 'body-parser'
import jwt from 'jsonwebtoken'
import routerPeliculas from './routes/peliculas.js'

const app = express()
const port = 3000

const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Formato: Bearer TOKEN
    if (!token) return res.status(401).json({ message: 'Token requerido' });
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(403).json({ message: 'Token inválido o expirado' });
        req.user = decoded; // Guardamos los datos del usuario en la petición
        next();
    });
};

app.use(bodyParser.json())
app.use('/peliculas', verificarToken, routerPeliculas)

app.listen(port, () => {
    console.log('servicio iniciado')
})

const SECRET_KEY = 'mi_clave_secreta_super_segura';

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    // Simulación de validación de usuario
    if (username === 'admin' && password === '1234') {
        const user = { id: 1, name: 'Heber' };
        // Generar JWT (expira en 1 hora)
        const token = jwt.sign(user, SECRET_KEY, { expiresIn: '1h' });
        res.json({ message: 'Login exitoso', token });
    } else {
        res.status(401).json({ message: 'Credenciales inválidas' });
    }
});
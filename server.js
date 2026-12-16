require('dotenv').config();
const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const express = require('express');
const helmet = require('helmet');
const mysql = require('mysql2/promise');
const { body, validationResult } = require('express-validator');

const app = express();
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

// Cabeceras de seguridad (CSP y HSTS entre ellas)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:"],
      formAction: ["'self'"]
    }
  },
  hsts: { maxAge: 31536000, includeSubDomains: true }
}));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Verificación de la conexión con la base de datos
app.get('/salud', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ estado: 'ok', baseDeDatos: 'conectada' });
  } catch (e) {
    res.status(500).json({ estado: 'error', baseDeDatos: 'sin conexión' });
  }
});

const validaciones = [
  body('nombre').trim().isLength({ min: 2, max: 100 }).escape(),
  body('correo').trim().isEmail().normalizeEmail(),
  body('telefono').optional({ checkFalsy: true }).trim().isLength({ max: 20 }).escape(),
  body('mensaje').trim().isLength({ min: 5, max: 1000 }).escape()
];

app.post('/contacto', validaciones, async (req, res) => {
  if (!validationResult(req).isEmpty()) {
    return res.status(400).send('Datos inválidos. Regresa y revisa el formulario.');
  }
  const { nombre, correo, telefono, mensaje } = req.body;
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [r] = await conn.query(
      `INSERT INTO clientes (nombre, correo, telefono) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), id = LAST_INSERT_ID(id)`,
      [nombre, correo, telefono || null]
    );
    await conn.query('INSERT INTO contactos (cliente_id, mensaje) VALUES (?, ?)', [r.insertId, mensaje]);
    await conn.commit();
    res.redirect('/gracias.html');
  } catch (e) {
    await conn.rollback();
    console.error(e);
    res.status(500).send('Error del servidor.');
  } finally {
    conn.release();
  }
});

// HTTPS con certificado local
const opciones = {
  key: fs.readFileSync(process.env.SSL_KEY),
  cert: fs.readFileSync(process.env.SSL_CERT)
};
const pHttps = Number(process.env.HTTPS_PORT);
https.createServer(opciones, app).listen(pHttps, () =>
  console.log(`HTTPS en el puerto ${pHttps}`));

// HTTP redirige a HTTPS (se fuerza el uso de HTTPS)
http.createServer((req, res) => {
  const host = (req.headers.host || '').split(':')[0];
  const puerto = pHttps === 443 ? '' : `:${pHttps}`;
  res.writeHead(301, { Location: `https://${host}${puerto}${req.url}` });
  res.end();
}).listen(Number(process.env.HTTP_PORT));


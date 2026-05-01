// config/db.js
// Configuración y conexión a MySQL usando mysql2 con Promesas

const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Pool de conexiones a MySQL.
 * El pool reutiliza conexiones y gestiona automáticamente
 * la reconexión ante caídas de la base de datos.
 */
const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:               process.env.DB_PORT     || 3306,
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'ventas_db',
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  charset:            'utf8mb4',
});

// Verificación de conexión al iniciar
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅  Conexión a MySQL establecida correctamente.');
    conn.release();
  } catch (err) {
    console.error('❌  Error al conectar con MySQL:', err.message);
    process.exit(1);
  }
})();

module.exports = pool;

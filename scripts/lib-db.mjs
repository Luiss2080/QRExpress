// Conexión de los scripts de base de datos. Pool pequeño y reintento si MySQL está al tope.
import mysql from 'mysql2/promise';

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

export async function abrir(opciones = {}) {
  const config = {
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: Number(process.env.DB_PORT ?? 3306),
    database: process.env.DB_NAME ?? 'qrexpress',
    user: process.env.DB_USER ?? 'qrexpress',
    password: process.env.DB_PASS ?? '',
    connectionLimit: Number(process.env.DB_POOL ?? 2),
    multipleStatements: true,
    dateStrings: true,
    ...opciones,
  };
  let ultimo;
  for (let intento = 1; intento <= 6; intento++) {
    try {
      const pool = mysql.createPool(config);
      await pool.query('SELECT 1');
      return pool;
    } catch (e) {
      ultimo = e;
      if (e.code !== 'ER_CON_COUNT_ERROR') break;
      await espera(1500 * intento);
    }
  }
  throw ultimo;
}

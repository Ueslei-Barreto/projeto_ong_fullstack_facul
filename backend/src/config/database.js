const sql = require('mssql');
require('dotenv').config();

const config = {
  server: process.env.DB_HOST || 'localhost\\SQLEXPRESS',
  port: parseInt(process.env.DB_PORT) || 1433,
  database: process.env.DB_NAME || 'ong_pets',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    encrypt: false,
    trustServerCertificate: true,
    enableArithAbort: true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let pool;

const getPool = async () => {
  if (!pool) {
    pool = await sql.connect(config);
    console.log('Conectado ao banco de dados');
  }
  return pool;
};

module.exports = { getPool, sql };

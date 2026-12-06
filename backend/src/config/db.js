import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const {
  MYSQL_HOST,
  MYSQL_PORT,
  MYSQL_USER,
  MYSQL_PASSWORD,
  MYSQL_DATABASE,
} = process.env;

if (!MYSQL_HOST || !MYSQL_USER || !MYSQL_DATABASE) {
  console.warn('⚠️ WARNING: MYSQL_HOST, MYSQL_USER, or MYSQL_DATABASE is not set in environment variables.');
}

export const pool = (MYSQL_HOST && MYSQL_USER && MYSQL_DATABASE)
  ? mysql.createPool({
      host: MYSQL_HOST,
      port: Number(MYSQL_PORT || 3306),
      user: MYSQL_USER,
      password: MYSQL_PASSWORD || '',
      database: MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    })
  : null;

export const testConnection = async () => {
  if (!pool) {
    console.error('❌ MySQL configuration missing.');
    return false;
  }
  try {
    const [rows] = await pool.query('SELECT 1 AS connected');
    if (rows && rows.length > 0) {
      console.log('✅ Connected to MySQL database successfully.');
      return true;
    }
  } catch (error) {
    console.error('❌ Error connecting to MySQL:', error.message);
    return false;
  }
  return false;
};

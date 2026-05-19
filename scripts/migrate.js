// Auto migration and seed script for MySQL
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

(async () => {
  const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    multipleStatements: true // Needed to run full SQL file
  };

  // Read SQL file
  const sqlPath = path.join(__dirname, '../sql/init-schema.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');

  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    // Extract DB name from config or .env
    const dbName = process.env.DB_NAME;
    if (!dbName) throw new Error('DB_NAME not set in .env');

    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;`);
    await connection.query(`USE \`${dbName}\`;`);

    // Run schema + seed
    await connection.query(sql);
    console.log('Database migrated and seeded successfully!');
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
})();

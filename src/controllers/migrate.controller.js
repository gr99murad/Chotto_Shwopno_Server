const { exec } = require('child_process');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

// POST /api/v1/migrate/trigger
const triggerMigration = async (req, res) => {
  const migrateScript = path.join(__dirname, '../../scripts/migrate.js');
  exec(`node "${migrateScript}"`, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ success: false, message: 'Migration failed', error: stderr || error.message });
    }
    res.json({ success: true, message: 'Migration completed', output: stdout });
  });
};

// POST /api/v1/migrate/drop-database
const dropDatabase = async (req, res) => {
  const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    multipleStatements: true
  };
  const dbName = process.env.DB_NAME;
  if (!dbName) return res.status(400).json({ success: false, message: 'DB_NAME not set in .env' });
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    await connection.query(`DROP DATABASE IF EXISTS \`${dbName}\`;`);
    res.json({ success: true, message: `Database '${dbName}' dropped successfully.` });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to drop database', error: err.message });
  } finally {
    if (connection) await connection.end();
  }
};

// POST /api/v1/migrate/drop-tables
const dropAllTables = async (req, res) => {
  const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    multipleStatements: true
  };
  const dbName = process.env.DB_NAME;
  if (!dbName) return res.status(400).json({ success: false, message: 'DB_NAME not set in .env' });
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    // Get all table names
    const [tables] = await connection.query('SHOW TABLES');
    const tableKey = `Tables_in_${dbName}`;
    const tableNames = tables.map(row => row[tableKey]);
    if (tableNames.length === 0) {
      return res.json({ success: true, message: 'No tables to drop.' });
    }
    // Disable foreign key checks
    await connection.query('SET FOREIGN_KEY_CHECKS = 0');
    // Drop all tables
    for (const table of tableNames) {
      await connection.query(`DROP TABLE IF EXISTS \`${table}\`;`);
    }
    // Enable foreign key checks
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');
    res.json({ success: true, message: `All tables dropped from database '${dbName}'.`, tables: tableNames });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to drop tables', error: err.message });
  } finally {
    if (connection) await connection.end();
  }
};

module.exports = { triggerMigration, dropDatabase, dropAllTables }; 
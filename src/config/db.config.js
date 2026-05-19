// src/config/db.config.js
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const { hashPassword } = require('../utils/auth');

dotenv.config();

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT || '3306', 10),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 10000,

    // Force NO SSL
    ssl: false
};

const pool = mysql.createPool(dbConfig);

const testConnection = async () => {
    let connection;
    try {
        connection = await pool.getConnection();
        console.log('MySQL Connected successfully.');
    } catch (error) {
        console.error('Error connecting to MySQL:', error.message);
        if (error.code === 'PROTOCOL_CONNECTION_LOST') {
            console.error('Database connection was closed.');
        }
        if (error.code === 'ER_CON_COUNT_ERROR') {
            console.error('Database has too many connections.');
        }
        if (error.code === 'ECONNREFUSED') {
            console.error('Database connection was refused.');
        }
        process.exit(1);
    } finally {
        if (connection) connection.release();
    }
};

const ensureDefaultAdmin = async () => {
    if (
        !process.env.DEFAULT_ADMIN_EMAIL ||
        !process.env.DEFAULT_ADMIN_PASSWORD ||
        !process.env.DEFAULT_ADMIN_NAME ||
        !process.env.DEFAULT_ADMIN_PHONE
    ) {
        console.warn('Default admin credentials not fully set in .env. Skipping admin creation/verification.');
        return;
    }

    let connection;
    try {
        connection = await pool.getConnection();
        const [rows] = await connection.execute(
            'SELECT UniqueID, Role FROM Users WHERE Email = ?',
            [process.env.DEFAULT_ADMIN_EMAIL]
        );

        if (rows.length === 0) {
            const hashedPassword = await hashPassword(process.env.DEFAULT_ADMIN_PASSWORD);
            const adminData = {
                Name: process.env.DEFAULT_ADMIN_NAME,
                PhoneNumber: process.env.DEFAULT_ADMIN_PHONE,
                Email: process.env.DEFAULT_ADMIN_EMAIL,
                Password: hashedPassword,
                Gender: 'Other',
                Role: 'Admin',
                BloodDonor: false,
                Volunteer: false
            };
            await connection.execute(
                'INSERT INTO Users (Name, PhoneNumber, Email, Password, Gender, Role, BloodDonor, Volunteer) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [
                    adminData.Name,
                    adminData.PhoneNumber,
                    adminData.Email,
                    adminData.Password,
                    adminData.Gender,
                    adminData.Role,
                    adminData.BloodDonor,
                    adminData.Volunteer
                ]
            );
            console.log(`Default admin user ${adminData.Email} created with Admin role.`);
        } else {
            if (rows[0].Role !== 'Admin') {
                await connection.execute(
                    'UPDATE Users SET Role = ? WHERE Email = ?',
                    ['Admin', process.env.DEFAULT_ADMIN_EMAIL]
                );
                console.log(`Default admin user ${process.env.DEFAULT_ADMIN_EMAIL} role updated to Admin.`);
            } else {
                console.log(`Default admin user ${process.env.DEFAULT_ADMIN_EMAIL} (Admin) already exists.`);
            }
        }
    } catch (error) {
        console.error('Error ensuring default admin:', error.message);
        if (error.code === 'ER_DUP_ENTRY') {
            console.warn(
                `Admin email ${process.env.DEFAULT_ADMIN_EMAIL} likely already exists. Check role manually if not Admin.`
            );
        }
    } finally {
        if (connection) connection.release();
    }
};

module.exports = {
    pool,
    testConnection,
    ensureDefaultAdmin
};

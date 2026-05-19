// src/models/user.model.js
const { pool } = require('../config/db.config');
const { hashPassword } = require('../utils/auth');

const User = {
    async create(userData) {
        const {
            Name,
            PhoneNumber,
            Email,
            Password,
            Gender,
            Location,
            TeacherOrStudentID,
            BloodDonor = false,
            Volunteer = false,
            Image,
            Role = 'User',
            LastBloodDonateDate = null,
            GoogleID = null,
            FacebookID = null
        } = userData;

        if (!Password) throw new Error("Password is required to create a user.");
        const hashedPassword = await hashPassword(Password);

        const sql = `
            INSERT INTO Users (
                Name, PhoneNumber, Email, Password, Gender, Location,
                TeacherOrStudentID, BloodDonor, Volunteer, Image, Role,
                LastBloodDonateDate, GoogleID, FacebookID
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const [result] = await pool.query(sql, [
            Name,
            PhoneNumber,
            Email,
            hashedPassword,
            Gender,
            Location,
            TeacherOrStudentID,
            BloodDonor,
            Volunteer,
            Image,
            Role,
            LastBloodDonateDate,
            GoogleID,
            FacebookID
        ]);

        const createdUser = {
            UniqueID: result.insertId,
            Name,
            PhoneNumber,
            Email,
            Gender,
            Location,
            TeacherOrStudentID,
            BloodDonor,
            Volunteer,
            Image,
            Role,
            LastBloodDonateDate,
            GoogleID,
            FacebookID
        };
        return createdUser; // Return without password
    },

    async findByEmail(email) {
        const sql = 'SELECT * FROM Users WHERE Email = ?';
        const [rows] = await pool.query(sql, [email]);
        return rows[0];
    },

    async findByGoogleId(googleId) {
        const sql = 'SELECT * FROM Users WHERE GoogleID = ?';
        const [rows] = await pool.query(sql, [googleId]);
        return rows[0];
    },

    async findByFacebookId(facebookId) {
        const sql = 'SELECT * FROM Users WHERE FacebookID = ?';
        const [rows] = await pool.query(sql, [facebookId]);
        return rows[0];
    },

    async findById(id) {
        const sql = `
            SELECT UniqueID, Name, PhoneNumber, Email, Gender, Location,
                   TeacherOrStudentID, BloodDonor, Volunteer, Image, Role,
                   LastBloodDonateDate, GoogleID, FacebookID
            FROM Users
            WHERE UniqueID = ?
        `;
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    },

    async findAll(filters = {}) {
        let sql = `
            SELECT UniqueID, Name, PhoneNumber, Email, Gender, Location,
                   TeacherOrStudentID, BloodDonor, Volunteer, Image, Role,
                   LastBloodDonateDate, GoogleID, FacebookID
            FROM Users
        `;
        const queryParams = [];

        // Example: if (filters.role) { sql += ' WHERE Role = ?'; queryParams.push(filters.role); }

        sql += ' ORDER BY Name ASC';
        const [rows] = await pool.query(sql, queryParams);
        return rows;
    },

    async updateById(id, userData) {
        const mutableFields = [
            'Name',
            'PhoneNumber',
            'Gender',
            'Location',
            'TeacherOrStudentID',
            'BloodDonor',
            'Volunteer',
            'Image',
            'LastBloodDonateDate',
            'GoogleID',
            'FacebookID'
        ];

        const fieldsToUpdate = {};

        for (const key of mutableFields) {
            if (userData[key] !== undefined) {
                fieldsToUpdate[key] = userData[key];
            }
        }

        if (userData.Password) {
            fieldsToUpdate.Password = await hashPassword(userData.Password);
        }
        if (userData.Role) {
            fieldsToUpdate.Role = userData.Role;
        }

        if (Object.keys(fieldsToUpdate).length === 0) {
            return this.findById(id);
        }

        const fieldEntries = Object.entries(fieldsToUpdate);
        const setClause = fieldEntries.map(([key]) => `\`${key}\` = ?`).join(', ');
        const values = fieldEntries.map(([, value]) => value);
        values.push(id);

        const sql = `UPDATE Users SET ${setClause} WHERE UniqueID = ?`;
        const [result] = await pool.query(sql, values);

        if (result.affectedRows > 0) {
            return this.findById(id);
        }
        return null;
    },

    async deleteById(id) {
        const sql = 'DELETE FROM Users WHERE UniqueID = ?';
        const [result] = await pool.query(sql, [id]);
        return result.affectedRows > 0;
    },

    async findVolunteers() {
        const sql = `
            SELECT UniqueID, Name, PhoneNumber, Email, Gender, Location,
                   Image, Role, LastBloodDonateDate
            FROM Users
            WHERE Volunteer = 1
            ORDER BY Name ASC
        `;
        const [rows] = await pool.query(sql);
        return rows;
    },

    async findVolunteerById(id) {
        const sql = `
            SELECT UniqueID, Name, PhoneNumber, Email, Gender, Location,
                   Image, Role, LastBloodDonateDate
            FROM Users
            WHERE UniqueID = ? AND Volunteer = 1
        `;
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    },

    // Blood donors
    async findBloodDonors() {
        const sql = `
            SELECT UniqueID, Name, PhoneNumber, Email, Gender, Location,
                   Image, Role, LastBloodDonateDate
            FROM Users
            WHERE BloodDonor = 1
            ORDER BY Name ASC
        `;
        const [rows] = await pool.query(sql);
        return rows;
    },

    async findBloodDonorById(id) {
        const sql = `
            SELECT UniqueID, Name, PhoneNumber, Email, Gender, Location,
                   Image, Role, LastBloodDonateDate
            FROM Users
            WHERE UniqueID = ? AND BloodDonor = 1
        `;
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    },
};

module.exports = User;

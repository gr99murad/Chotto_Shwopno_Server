// src/models/emergency.model.js
const { pool } = require('../config/db.config');

const Emergency = {
    async create(data) {
        const { Title, Location, Latitude, Longitude, PhoneNumbers, Type } = data;
        const sql = `
            INSERT INTO Emergency (Title, Location, Latitude, Longitude, PhoneNumbers, Type)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await pool.query(sql, [Title, Location, Latitude, Longitude, PhoneNumbers, Type]);
        return { UniqueID: result.insertId, Title, Location, Latitude, Longitude, PhoneNumbers, Type };
    },

    async findById(id) {
        const sql = 'SELECT * FROM Emergency WHERE UniqueID = ?';
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    },

    async findAll() {
        const sql = 'SELECT * FROM Emergency ORDER BY Type ASC, Title ASC';
        const [rows] = await pool.query(sql);
        return rows;
    },

    async findByType(type) {
        const sql = `SELECT * FROM Emergency WHERE Type = ? ORDER BY Title ASC`;
        const [rows] = await pool.query(sql, [type]);
        return rows;
    },

    async updateById(id, data) {
        const { Title, Location, Latitude, Longitude, PhoneNumbers, Type } = data;
        const fieldsToUpdate = {};
        if (Title !== undefined) fieldsToUpdate.Title = Title;
        if (Location !== undefined) fieldsToUpdate.Location = Location;
        if (Latitude !== undefined) fieldsToUpdate.Latitude = Latitude;
        if (Longitude !== undefined) fieldsToUpdate.Longitude = Longitude;
        if (PhoneNumbers !== undefined) fieldsToUpdate.PhoneNumbers = PhoneNumbers;
        if (Type !== undefined) fieldsToUpdate.Type = Type;

        if (Object.keys(fieldsToUpdate).length === 0) return this.findById(id);

        const fieldEntries = Object.entries(fieldsToUpdate);
        const setClause = fieldEntries.map(([key]) => `\`${key}\` = ?`).join(', ');
        const values = fieldEntries.map(([, value]) => value);
        values.push(id);

        const sql = `UPDATE Emergency SET ${setClause} WHERE UniqueID = ?`;
        const [result] = await pool.query(sql, values);
        if (result.affectedRows > 0) {
            return this.findById(id);
        }
        return null;
    },

    async deleteById(id) {
        const sql = 'DELETE FROM Emergency WHERE UniqueID = ?';
        const [result] = await pool.query(sql, [id]);
        return result.affectedRows > 0;
    }
};

module.exports = Emergency;

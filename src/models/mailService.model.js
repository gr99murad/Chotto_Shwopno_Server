// src/models/mailService.model.js
const { pool } = require('../config/db.config');
// IMPORTANT: Password for the mail service account is stored as plain text.
// This is necessary for Nodemailer to authenticate with the SMTP server.
// Ensure the table `SaveChildren` and this service's endpoints are highly secured.

const MailService = {
    // For creating/updating the SINGLE mail service credential.
    // The table `SaveChildren` is designed to hold one primary sending account normally.
    async upsertCredential(data) {
        const { Mail, Password } = data;
        if (!Mail || !Password) throw new Error("Mail and Password are required for mail service credentials.");

        // This model assumes a single entry for the application's mail sending account.
        // It will try to update if exists, or insert if not.
        // For simplicity, we'll use UniqueID 1 or a fixed known ID if only one is ever needed.
        // Or, just find the first one, update it, if not found, create it.

        const [existing] = await pool.query('SELECT UniqueID FROM SaveChildren ORDER BY UniqueID LIMIT 1');
        let result;
        if (existing.length > 0) { // Update existing
            const existingId = existing[0].UniqueID;
            const sql = 'UPDATE SaveChildren SET Mail = ?, Password = ? WHERE UniqueID = ?';
            [result] = await pool.query(sql, [Mail, Password, existingId]);
            return { id: existingId, Mail, updated: result.affectedRows > 0 };
        } else { // Insert new
            const sql = 'INSERT INTO SaveChildren (Mail, Password) VALUES (?, ?)';
            [result] = await pool.query(sql, [Mail, Password]);
            return { id: result.insertId, Mail, created: true };
        }
    },

    async findById(id) {
        const sql = 'SELECT UniqueID, Mail, Password FROM SaveChildren WHERE UniqueID = ?';
        const [rows] = await pool.query(sql, [id]);
        return rows[0]; // Returns password for internal Nodemailer use
    },

    async findOne() { // Gets the first (presumably only) credential for Nodemailer
        const sql = 'SELECT UniqueID, Mail, Password FROM SaveChildren ORDER BY UniqueID LIMIT 1';
        const [rows] = await pool.query(sql);
        return rows[0]; // Returns password
    },

    // This is for admin to see what's configured, password should not be returned.
    async getConfiguration() {
        const sql = 'SELECT UniqueID, Mail FROM SaveChildren ORDER BY UniqueID LIMIT 1';
        const [rows] = await pool.query(sql);
        return rows[0];
    },

    async deleteById(id) { // If allowing deletion
        const sql = 'DELETE FROM SaveChildren WHERE UniqueID = ?';
        const [result] = await pool.query(sql, [id]);
        return result.affectedRows > 0;
    }, // <-- This comma was missing

    // The API provides PUT /api/v1/mail-service/credentials/:id.
    // So we need create, updateById, findById (for update logic), deleteById.
    // And findOne for Nodemailer.
    // The PUT endpoint implies there could be multiple entries managed by ID,
    // even though Nodemailer would likely use just one primary one.
    async create(data) { // Standard create if managing multiple by ID.
        const { Mail, Password } = data;
        if (!Mail || !Password) throw new Error("Mail and Password are required.");
        const sql = 'INSERT INTO SaveChildren (Mail, Password) VALUES (?, ?)';
        const [result] = await pool.query(sql, [Mail, Password]);
        return { id: result.insertId, Mail }; // Don't return password in API response
    },

    async updateById(id, data) {
        const { Mail, Password } = data;
        const fieldsToUpdate = {};
        if (Mail) fieldsToUpdate.Mail = Mail;
        if (Password) fieldsToUpdate.Password = Password; // Actual password

        if (Object.keys(fieldsToUpdate).length === 0) {
            const current = await this.findById(id);
            return current ? { id: current.UniqueID, Mail: current.Mail } : null;
        }

        const fieldEntries = Object.entries(fieldsToUpdate);
        const setClause = fieldEntries.map(([key]) => `\`${key}\` = ?`).join(', ');
        const values = fieldEntries.map(([, value]) => value);
        values.push(id);

        const sql = `UPDATE SaveChildren SET ${setClause} WHERE UniqueID = ?`;
        const [result] = await pool.query(sql, values);
        if (result.affectedRows > 0) {
             const updated = await this.findById(id);
             return updated ? { id: updated.UniqueID, Mail: updated.Mail } : null;
        }
        return null;
    }
};

module.exports = MailService;
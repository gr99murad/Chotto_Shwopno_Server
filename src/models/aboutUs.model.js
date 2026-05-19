// src/models/aboutUs.model.js
const { pool } = require('../config/db.config');

const parseImages = (item) => {
    if (item && item.Images && typeof item.Images === 'string') {
        try {
            item.Images = JSON.parse(item.Images);
        } catch (e) {
            item.Images = [item.Images]; // Assume single image if not valid JSON
        }
    } else if (item && item.Images === null) {
        item.Images = [];
    }
    return item;
};

const AboutUs = {
    async create(data) {
        const { Title, Description, Images } = data;
        // Store Images as JSON string if it's an array, otherwise as is (single path)
        const imagesToStore = Array.isArray(Images) ? JSON.stringify(Images) : Images;
        const sql = 'INSERT INTO AboutUs (Title, Description, Images) VALUES (?, ?, ?)';
        const [result] = await pool.query(sql, [Title, Description, imagesToStore]);
        const createdItem = { UniqueID: result.insertId, Title, Description, Images: Array.isArray(Images) ? Images : (Images ? [Images] : []) };
        return createdItem;
    },

    async findOne() { // Usually, there's one main "About Us"
        const sql = 'SELECT * FROM AboutUs ORDER BY UniqueID DESC LIMIT 1'; // Get the latest one
        const [rows] = await pool.query(sql);
        return parseImages(rows[0]);
    },

    async findById(id) {
        const sql = 'SELECT * FROM AboutUs WHERE UniqueID = ?';
        const [rows] = await pool.query(sql, [id]);
        return parseImages(rows[0]);
    },

     async findAll() { // If multiple AboutUs sections are allowed
        const sql = 'SELECT * FROM AboutUs ORDER BY UniqueID ASC';
        const [rows] = await pool.query(sql);
        return rows.map(parseImages);
    },

    async updateById(id, data) {
        const { Title, Description, Images } = data; // Images could be new array of paths, or string, or null
        const fieldsToUpdate = {};
        if (Title !== undefined) fieldsToUpdate.Title = Title;
        if (Description !== undefined) fieldsToUpdate.Description = Description;
        if (Images !== undefined) { // Handle image update/replacement
            fieldsToUpdate.Images = Array.isArray(Images) ? JSON.stringify(Images) : Images;
        }

        if (Object.keys(fieldsToUpdate).length === 0) return this.findById(id);

        const fieldEntries = Object.entries(fieldsToUpdate);
        const setClause = fieldEntries.map(([key]) => `\`${key}\` = ?`).join(', ');
        const values = fieldEntries.map(([, value]) => value);
        values.push(id);

        const sql = `UPDATE AboutUs SET ${setClause} WHERE UniqueID = ?`;
        const [result] = await pool.query(sql, values);
        if (result.affectedRows > 0) {
            return this.findById(id);
        }
        return null;
    },

    async deleteById(id) {
        const sql = 'DELETE FROM AboutUs WHERE UniqueID = ?';
        const [result] = await pool.query(sql, [id]);
        return result.affectedRows > 0;
    }
};

module.exports = AboutUs;
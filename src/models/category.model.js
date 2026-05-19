// src/models/category.model.js
const { pool } = require('../config/db.config');

const Category = {
    async create(data) {
        const { NoOfCategory, Title, Description } = data;
        const sql = 'INSERT INTO Categories (NoOfCategory, Title, Description) VALUES (?, ?, ?)';
        const [result] = await pool.query(sql, [NoOfCategory, Title, Description]);
        return { UniqueID: result.insertId, NoOfCategory, Title, Description };
    },

    async findById(id) {
        const sql = 'SELECT * FROM Categories WHERE UniqueID = ?';
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    },

    async findAll() {
        const sql = 'SELECT * FROM Categories ORDER BY Title ASC';
        const [rows] = await pool.query(sql);
        return rows;
    },

    async updateById(id, data) {
        const { NoOfCategory, Title, Description } = data;
        const fieldsToUpdate = {};
        if (NoOfCategory !== undefined) fieldsToUpdate.NoOfCategory = NoOfCategory;
        if (Title !== undefined) fieldsToUpdate.Title = Title;
        if (Description !== undefined) fieldsToUpdate.Description = Description;


        if (Object.keys(fieldsToUpdate).length === 0) return this.findById(id);

        const fieldEntries = Object.entries(fieldsToUpdate);
        const setClause = fieldEntries.map(([key]) => `\`${key}\` = ?`).join(', ');
        const values = fieldEntries.map(([, value]) => value);
        values.push(id);

        const sql = `UPDATE Categories SET ${setClause} WHERE UniqueID = ?`;
        const [result] = await pool.query(sql, values);
        if (result.affectedRows > 0) {
            return this.findById(id);
        }
        return null;
    },

    async deleteById(id) {
        const sql = 'DELETE FROM Categories WHERE UniqueID = ?';
        const [result] = await pool.query(sql, [id]);
        return result.affectedRows > 0;
    }
};
module.exports = Category;
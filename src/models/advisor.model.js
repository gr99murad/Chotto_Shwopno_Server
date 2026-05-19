// src/models/advisor.model.js
const { pool } = require('../config/db.config');

const Advisor = {
    async create(advisorData) {
        const { Title, Description, Image } = advisorData;
        const sql = 'INSERT INTO Advisor (Title, Description, Image) VALUES (?, ?, ?)';
        const [result] = await pool.query(sql, [Title, Description, Image]);
        return { UniqueID: result.insertId, Title, Description, Image };
    },

    async findById(id) {
        const sql = 'SELECT * FROM Advisor WHERE UniqueID = ?';
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    },

    async findAll({ limit, offset }) {
        let countSql = 'SELECT COUNT(*) as totalItems FROM Advisor';
        const [totalResult] = await pool.query(countSql);
        const totalItems = totalResult[0].totalItems;

        let dataSql = 'SELECT * FROM Advisor ORDER BY Title ASC';
        const queryParams = [];
        if (limit !== undefined && offset !== undefined) {
            dataSql += ' LIMIT ? OFFSET ?';
            queryParams.push(limit, offset);
        }
        const [advisors] = await pool.query(dataSql, queryParams);
        return { totalItems, advisors };
    },

    async updateById(id, advisorData) {
        const { Title, Description, Image } = advisorData;
        const fieldsToUpdate = {};
        if (Title !== undefined) fieldsToUpdate.Title = Title;
        if (Description !== undefined) fieldsToUpdate.Description = Description;
        if (Image !== undefined) fieldsToUpdate.Image = Image; // Allows setting Image to null if explicitly passed as such

        if (Object.keys(fieldsToUpdate).length === 0) return this.findById(id);

        const fieldEntries = Object.entries(fieldsToUpdate);
        const setClause = fieldEntries.map(([key]) => `\`${key}\` = ?`).join(', ');
        const values = fieldEntries.map(([, value]) => value);
        values.push(id);

        const sql = `UPDATE Advisor SET ${setClause} WHERE UniqueID = ?`;
        const [result] = await pool.query(sql, values);
        if (result.affectedRows > 0) {
            return this.findById(id);
        }
        return null;
    },

    async deleteById(id) {
        const sql = 'DELETE FROM Advisor WHERE UniqueID = ?';
        const [result] = await pool.query(sql, [id]);
        return result.affectedRows > 0;
    }
};

module.exports = Advisor;
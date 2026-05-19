// src/models/campaign.model.js
const { pool } = require('../config/db.config');

const parseCampaignImages = (campaign) => {
    if (campaign && campaign.Images && typeof campaign.Images === 'string') {
        try {
            campaign.Images = JSON.parse(campaign.Images);
        } catch (e) { // If not valid JSON, treat as a single image path in an array
            campaign.Images = [campaign.Images];
        }
    } else if (campaign && campaign.Images === null) {
        campaign.Images = [];
    }
    return campaign;
};


const Campaign = {
    async create(campaignData) {
        const { Title, Description, Images } = campaignData;
        const imagesToStore = Array.isArray(Images) ? JSON.stringify(Images) : Images;
        const sql = 'INSERT INTO Campaign (Title, Description, Images) VALUES (?, ?, ?)';
        const [result] = await pool.query(sql, [Title, Description, imagesToStore]);
        return parseCampaignImages({ UniqueID: result.insertId, Title, Description, Images: Array.isArray(Images) ? Images : (Images ? [Images] : []) });
    },

    async findById(id) {
        const sql = 'SELECT * FROM Campaign WHERE UniqueID = ?';
        const [rows] = await pool.query(sql, [id]);
        return parseCampaignImages(rows[0]);
    },

    async findAll({ limit, offset }) {
        const countSql = 'SELECT COUNT(*) as totalItems FROM Campaign';
        const [totalResult] = await pool.query(countSql);
        const totalItems = totalResult[0].totalItems;

        let dataSql = 'SELECT * FROM Campaign ORDER BY UniqueID DESC';
        const queryParams = [];
        if (limit !== undefined && offset !== undefined) {
            dataSql += ' LIMIT ? OFFSET ?';
            queryParams.push(limit, offset);
        }
        const [rows] = await pool.query(dataSql, queryParams);
        const campaigns = rows.map(parseCampaignImages);
        return { totalItems, campaigns };
    },

    async updateById(id, campaignData) {
        const { Title, Description, Images } = campaignData; // Images is an array of paths or null/undefined
        const fieldsToUpdate = {};
        if (Title !== undefined) fieldsToUpdate.Title = Title;
        if (Description !== undefined) fieldsToUpdate.Description = Description;
        if (Images !== undefined) { // If Images is provided (can be null to clear, or array of new paths)
            fieldsToUpdate.Images = Array.isArray(Images) ? JSON.stringify(Images) : Images;
        }

        if (Object.keys(fieldsToUpdate).length === 0) return this.findById(id);

        const fieldEntries = Object.entries(fieldsToUpdate);
        const setClause = fieldEntries.map(([key]) => `\`${key}\` = ?`).join(', ');
        const values = fieldEntries.map(([, value]) => value);
        values.push(id);

        const sql = `UPDATE Campaign SET ${setClause} WHERE UniqueID = ?`;
        const [result] = await pool.query(sql, values);
        if (result.affectedRows > 0) {
            return this.findById(id);
        }
        return null;
    },

    async deleteById(id) {
        const sql = 'DELETE FROM Campaign WHERE UniqueID = ?';
        const [result] = await pool.query(sql, [id]);
        return result.affectedRows > 0;
    }
};

module.exports = Campaign;
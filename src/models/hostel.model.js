// src/models/hostel.model.js
const { pool } = require('../config/db.config');

const Hostel = {
  async findAll({ limit = 10, offset = 0 }) {
    const [countRows] = await pool.query(
      'SELECT COUNT(*) AS totalItems FROM Hostels'
    );
    const totalItems = countRows[0]?.totalItems ?? 0;

    const [rows] = await pool.query(
      'SELECT * FROM Hostels ORDER BY UniqueID DESC LIMIT ? OFFSET ?',
      [Number(limit), Number(offset)]
    );

    return { totalItems, hostels: rows };
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT * FROM Hostels WHERE UniqueID = ? LIMIT 1',
      [id]
    );
    return rows[0] || null;
  },

  async create(data) {
    const [res] = await pool.query('INSERT INTO Hostels SET ?', [data]);
    return Hostel.findById(res.insertId);
  },

  async updateById(id, data) {
    const [res] = await pool.query('UPDATE Hostels SET ? WHERE UniqueID = ?', [data, id]);
    if (!res.affectedRows) return null;
    return Hostel.findById(id);
  },

  async deleteById(id) {
    const [res] = await pool.query('DELETE FROM Hostels WHERE UniqueID = ?', [id]);
    return !!res.affectedRows;
  },
};

module.exports = Hostel;

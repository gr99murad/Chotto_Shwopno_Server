// src/controllers/hostel.controller.js
const Hostel = require('../models/hostel.model');

// GET /api/v1/hostels
const getAllHostels = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const pageSize = parseInt(req.query.pageSize, 10) || 10;
    const offset = (page - 1) * pageSize;

    const { totalItems, hostels } = await Hostel.findAll({ limit: pageSize, offset });
    const totalPages = Math.ceil((totalItems || 0) / pageSize);

    res.status(200).json({
      success: true,
      data: hostels,
      pagination: { currentPage: page, pageSize, totalPages, totalItems }
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/v1/hostels/:id
const getHostelById = async (req, res, next) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    if (!hostel) return res.status(404).json({ success: false, message: 'Hostel not found.' });
    res.status(200).json({ success: true, data: hostel });
  } catch (err) {
    next(err);
  }
};

// POST /api/v1/hostels
const addHostel = async (req, res, next) => {
  try {
    const created = await Hostel.create(req.body);
    res.status(201).json({ success: true, message: 'Hostel created.', data: created });
  } catch (err) {
    next(err);
  }
};

// PUT /api/v1/hostels/:id
const updateHostel = async (req, res, next) => {
  try {
    const updated = await Hostel.updateById(req.params.id, req.body);
    if (!updated) return res.status(404).json({ success: false, message: 'Hostel not found or update failed.' });
    res.status(200).json({ success: true, message: 'Hostel updated.', data: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/v1/hostels/:id
const removeHostel = async (req, res, next) => {
  try {
    const ok = await Hostel.deleteById(req.params.id);
    if (!ok) return res.status(404).json({ success: false, message: 'Hostel not found.' });
    res.status(200).json({ success: true, message: 'Hostel removed.' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllHostels,
  getHostelById,
  addHostel,
  updateHostel,
  removeHostel
};

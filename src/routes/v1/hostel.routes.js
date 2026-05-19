// src/routes/v1/hostel.routes.js
const express = require('express');
const hostelController = require('../../controllers/hostel.controller');
const { protect, authorize } = require('../../middlewares/auth.middleware');

const router = express.Router();

// --- Public Routes ---

// GET /api/v1/hostels – List all hostels (Public, paginated)
router.get('/', hostelController.getAllHostels);

// GET /api/v1/hostels/:id – Get a single hostel (Public)
router.get('/:id', hostelController.getHostelById);

// --- Admin Only Routes ---
router.use(protect, authorize('Admin'));

// POST /api/v1/hostels – Create hostel (Admin)
router.post('/', hostelController.addHostel);

// PUT /api/v1/hostels/:id – Update hostel (Admin)
router.put('/:id', hostelController.updateHostel);

// DELETE /api/v1/hostels/:id – Delete hostel (Admin)
router.delete('/:id', hostelController.removeHostel);

module.exports = router;

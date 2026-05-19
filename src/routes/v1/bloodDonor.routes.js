const express = require('express');
const userController = require('../../controllers/user.controller');

const router = express.Router();

// GET /api/v1/blood-donors – Get all blood donors (Public)
router.get('/', userController.getAllBloodDonors);

// GET /api/v1/blood-donors/:id – Get single blood donor (Public)
router.get('/:id', userController.getBloodDonorById);

module.exports = router;

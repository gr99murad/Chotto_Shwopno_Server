// src/routes/v1/volunteer.routes.js
const express = require('express');
const userController = require('../../controllers/user.controller'); // Uses user controller methods
const { protect, authorize } = require('../../middlewares/auth.middleware');
const { idParamValidator, userUpdateValidator, handleValidationErrors } = require('../../utils/validators');
const { uploadProfilePic } = require('../../utils/fileUpload');


const router = express.Router();

// GET /api/v1/volunteers – Get all volunteers (Public)
router.get('/', userController.getAllVolunteers);

// GET /api/v1/volunteers/:id – Get single volunteer (Public)
router.get(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    userController.getVolunteerById
);

// --- Protected Routes ---
// POST /api/v1/volunteers – Register as volunteer (Logged-in user action)
router.post(
    '/',
    protect,
    // No specific validation body needed if it's just a flag, handled in controller
    userController.registerAsVolunteer
);

// PUT /api/v1/volunteers/:id – Update volunteer (Admin or self - to update their user profile details or un-volunteer)
router.put(
    '/:id',
    protect,
    uploadProfilePic,
    idParamValidator,
    userUpdateValidator, // Generic user update can apply; controller manages Volunteer flag
    handleValidationErrors,
    userController.updateVolunteer // Specific controller method for volunteer context
);

// DELETE /api/v1/volunteers/:id – Unregister as volunteer (Admin or self)
router.delete(
    '/:id',
    protect,
    idParamValidator,
    handleValidationErrors,
    userController.deleteVolunteer // Sets Volunteer flag to false
);

module.exports = router;
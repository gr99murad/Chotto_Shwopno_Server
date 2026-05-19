// src/routes/v1/emergency.routes.js
const express = require('express');
const emergencyController = require('../../controllers/emergency.controller');
const { protect, authorize } = require('../../middlewares/auth.middleware');
const { idParamValidator, emergencyValidator, handleValidationErrors } = require('../../utils/validators');

const router = express.Router();

// GET /api/v1/emergency – Get all emergency services (Public)
router.get('/', emergencyController.getAllEmergencyContacts);


// GET /api/v1/emergency/:id – Get single emergency service (Public)
router.get(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    emergencyController.getEmergencyContactById
);




// --- Admin Only Routes ---
router.use(protect, authorize('Admin'));

// POST /api/v1/emergency – Add emergency contact
router.post(
    '/',
    emergencyValidator,
    handleValidationErrors,
    emergencyController.addEmergencyContact
);

// PUT /api/v1/emergency/:id – Update emergency contact
router.put(
    '/:id',
    idParamValidator,
    emergencyValidator,
    handleValidationErrors,
    emergencyController.updateEmergencyContact
);

// DELETE /api/v1/emergency/:id – Delete emergency contact
router.delete(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    emergencyController.deleteEmergencyContact
);

module.exports = router;
// src/routes/v1/advisor.routes.js
const express = require('express');
const advisorController = require('../../controllers/advisor.controller');
const { protect, authorize } = require('../../middlewares/auth.middleware');
const { idParamValidator, advisorValidator, paginationValidator, handleValidationErrors } = require('../../utils/validators');
const { uploadAdvisorImage } = require('../../utils/fileUpload'); // .single('Image')

const router = express.Router();

// GET /api/v1/advisors – List all advisors (Public, with pagination)
router.get(
    '/',
    paginationValidator,
    handleValidationErrors,
    advisorController.getAllAdvisors
);

// GET /api/v1/advisors/:id – Get single advisor (Public)
router.get(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    advisorController.getAdvisorById
);

// --- Admin Only Routes ---
router.use(protect, authorize('Admin'));

// POST /api/v1/advisors – Add new advisor
router.post(
    '/',
    uploadAdvisorImage, // Expects field 'Image'
    advisorValidator,
    handleValidationErrors,
    advisorController.addAdvisor
);

// PUT /api/v1/advisors/:id – Update advisor
router.put(
    '/:id',
    uploadAdvisorImage,
    idParamValidator,
    advisorValidator,
    handleValidationErrors,
    advisorController.updateAdvisor
);

// DELETE /api/v1/advisors/:id – Remove advisor
router.delete(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    advisorController.removeAdvisor
);

module.exports = router;
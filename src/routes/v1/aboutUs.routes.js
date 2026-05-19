// src/routes/v1/aboutUs.routes.js
const express = require('express');
const aboutUsController = require('../../controllers/aboutUs.controller');
const { protect, authorize } = require('../../middlewares/auth.middleware');
const { idParamValidator, aboutUsValidator, handleValidationErrors } = require('../../utils/validators');
const { uploadAboutUsImage } = require('../../utils/fileUpload'); // .array('Images', 5)

const router = express.Router();

// GET /api/v1/about – Get about info (Public)
router.get('/', aboutUsController.getAboutInfo);

// Optional: GET /api/v1/about/:id if you want to fetch specific About Us sections by ID publicly
// router.get('/:id', idParamValidator, handleValidationErrors, aboutUsController.getAboutInfoById);

// --- Admin Only Routes ---
router.use(protect, authorize('Admin'));

// POST /api/v1/about – Create about section
router.post(
    '/',
    uploadAboutUsImage, // Expects field 'Images', up to 5 files
    aboutUsValidator,
    handleValidationErrors,
    aboutUsController.createAboutSection
);

// PUT /api/v1/about/:id – Update about info
router.put(
    '/:id',
    uploadAboutUsImage,
    idParamValidator,
    aboutUsValidator,
    handleValidationErrors,
    aboutUsController.updateAboutInfo
);

// DELETE /api/v1/about/:id – Delete about section
router.delete(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    aboutUsController.deleteAboutSection
);

module.exports = router;
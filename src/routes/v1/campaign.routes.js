// src/routes/v1/campaign.routes.js
const express = require('express');
const campaignController = require('../../controllers/campaign.controller');
const { protect, authorize } = require('../../middlewares/auth.middleware');
const { idParamValidator, campaignValidator, paginationValidator, handleValidationErrors } = require('../../utils/validators');
const { uploadCampaignImage } = require('../../utils/fileUpload'); // .array('Images', 5)

const router = express.Router();

// GET /api/v1/campaigns – Get all campaigns (Public, with pagination)
router.get(
    '/',
    paginationValidator,
    handleValidationErrors,
    campaignController.getAllCampaigns
);

// GET /api/v1/campaigns/:id – Get single campaign (Public)
router.get(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    campaignController.getCampaignById
);

// --- Admin Only Routes ---
router.use(protect, authorize('Admin'));

// POST /api/v1/campaigns – Create campaign
router.post(
    '/',
    uploadCampaignImage, // Expects field 'Images', up to 5 files
    campaignValidator,
    handleValidationErrors,
    campaignController.createCampaign
);

// PUT /api/v1/campaigns/:id – Update campaign
router.put(
    '/:id',
    uploadCampaignImage,
    idParamValidator,
    campaignValidator,
    handleValidationErrors,
    campaignController.updateCampaign
);

// DELETE /api/v1/campaigns/:id – Delete campaign
router.delete(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    campaignController.deleteCampaign
);

module.exports = router;
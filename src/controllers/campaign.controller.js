// src/controllers/campaign.controller.js
const Campaign = require('../models/campaign.model');
const { deleteMultipleFilesHelper } = require('../utils/fileUpload');

// GET /api/v1/campaigns – Get all campaigns (Public, with pagination)
const getAllCampaigns = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const pageSize = parseInt(req.query.pageSize, 10) || 10;
        const offset = (page - 1) * pageSize;

        const { totalItems, campaigns } = await Campaign.findAll({ limit: pageSize, offset });
        const totalPages = Math.ceil(totalItems / pageSize);

        res.status(200).json({
            success: true,
            data: campaigns,
            pagination: {
                currentPage: page,
                pageSize,
                totalPages,
                totalItems
            }
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/campaigns/:id - Get single campaign (Public)
const getCampaignById = async (req, res, next) => {
    try {
        const campaign = await Campaign.findById(req.params.id);
        if (!campaign) {
            return res.status(404).json({ success: false, message: 'Campaign not found.' });
        }
        res.status(200).json({ success: true, data: campaign });
    } catch (error) {
        next(error);
    }
};

// POST /api/v1/campaigns – Create campaign (Admin only)
const createCampaign = async (req, res, next) => {
    const { Title, Description } = req.body;
    const campaignData = { Title, Description };
    let uploadedImagePaths = [];

    if (req.files && req.files.length > 0) { // From upload.array('Images')
        uploadedImagePaths = req.files.map(file => `/uploads/campaigns/${file.filename}`);
        campaignData.Images = uploadedImagePaths;
    }

    try {
        const campaign = await Campaign.create(campaignData);
        res.status(201).json({ success: true, message: 'Campaign created successfully.', data: campaign });
    } catch (error) {
        if (uploadedImagePaths.length > 0) deleteMultipleFilesHelper(uploadedImagePaths);
        next(error);
    }
};

// PUT /api/v1/campaigns/:id – Update campaign (Admin only)
const updateCampaign = async (req, res, next) => {
    const campaignId = req.params.id;
    const { Title, Description } = req.body;
    const updateData = {};
    if (Title !== undefined) updateData.Title = Title;
    if (Description !== undefined) updateData.Description = Description;

    let newImagePaths = [];
    let oldImagePaths = [];

    try {
        const existingCampaign = await Campaign.findById(campaignId);
        if (!existingCampaign) {
            if (req.files && req.files.length > 0) req.files.forEach(f => deleteUploadedFileHelper(`campaigns/${f.filename}`));
            return res.status(404).json({ success: false, message: 'Campaign not found.' });
        }
        oldImagePaths = existingCampaign.Images || [];

        if (req.files && req.files.length > 0) { // New images uploaded, replace old
            newImagePaths = req.files.map(file => `/uploads/campaigns/${file.filename}`);
            updateData.Images = newImagePaths;
        } else if (req.body.Images !== undefined) { // Explicit image array from client (can be empty or reordered)
            updateData.Images = Array.isArray(req.body.Images) ? req.body.Images : (req.body.Images === null ? [] : oldImagePaths);
        }
        // If req.body.Images is undefined, and no files uploaded, images remain untouched in DB unless model handles it.

        const updatedCampaign = await Campaign.updateById(campaignId, updateData);
        if (!updatedCampaign) {
            if (newImagePaths.length > 0) deleteMultipleFilesHelper(newImagePaths);
            return res.status(404).json({ success: false, message: 'Campaign not found or update failed.' });
        }

        // Cleanup old images if new ones were set or images were changed/cleared
        if (updateData.Images !== undefined) {
            const imagesToDelete = oldImagePaths.filter(oldPath => !updatedCampaign.Images.includes(oldPath));
            if (imagesToDelete.length > 0) {
                deleteMultipleFilesHelper(imagesToDelete);
            }
        }

        res.status(200).json({ success: true, message: 'Campaign updated successfully.', data: updatedCampaign });
    } catch (error) {
        if (newImagePaths.length > 0) deleteMultipleFilesHelper(newImagePaths);
        next(error);
    }
};

// DELETE /api/v1/campaigns/:id – Delete campaign (Admin only)
const deleteCampaign = async (req, res, next) => {
    const campaignId = req.params.id;
    try {
        const campaignToDelete = await Campaign.findById(campaignId);
        if (!campaignToDelete) {
            return res.status(404).json({ success: false, message: 'Campaign not found.' });
        }

        const success = await Campaign.deleteById(campaignId);
        if (!success) {
            return res.status(500).json({ success: false, message: 'Failed to delete campaign.' });
        }

        if (campaignToDelete.Images && campaignToDelete.Images.length > 0) {
            deleteMultipleFilesHelper(campaignToDelete.Images);
        }
        res.status(200).json({ success: true, message: 'Campaign deleted successfully.' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllCampaigns,
    getCampaignById,
    createCampaign,
    updateCampaign,
    deleteCampaign
};
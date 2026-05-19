// src/controllers/aboutUs.controller.js
const AboutUs = require('../models/aboutUs.model');
const { deleteMultipleFilesHelper, deleteUploadedFileHelper } = require('../utils/fileUpload');

// GET /api/v1/about – Get about info (typically the latest or a single one)
const getAboutInfo = async (req, res, next) => {
    try {
        // const aboutInfo = await AboutUs.findOne(); // Gets the latest one
        // Or if you allow multiple and want to list all:
        const aboutInfoList = await AboutUs.findAll();
        if (!aboutInfoList || aboutInfoList.length === 0) {
            // Return empty or a default structure if preferred
            return res.status(200).json({ success: true, message: 'About Us information not yet set.', data: null });
        }
        // For this API (GET /about), returning the first/primary one makes sense.
        // If you want to list all via a different endpoint, that's fine too.
        // For now, let's assume GET /about gets the primary/first entry if multiple exist,
        // or a list if that's the design. The API list implies a single GET, not GET by ID.
        // So, findOne() or findAll()[0] might be appropriate.
        // Given API has POST/PUT/DELETE by ID, let's assume GET /about means "get the active/primary one"
        // OR simply list all available. For now, findOne (latest).
        const primaryAboutInfo = await AboutUs.findOne();
         if (!primaryAboutInfo) {
            return res.status(200).json({ success: true, message: 'About Us information not configured.', data: null });
        }
        res.status(200).json({ success: true, data: primaryAboutInfo });
    } catch (error) {
        next(error);
    }
};
// To support GET /api/v1/about/:id (if added to routes)
const getAboutInfoById = async (req, res, next) => {
    try {
        const aboutInfo = await AboutUs.findById(req.params.id);
        if (!aboutInfo) {
            return res.status(404).json({ success: false, message: 'About Us section not found.'});
        }
        res.status(200).json({ success: true, data: aboutInfo });
    } catch (error) {
        next(error);
    }
};


// POST /api/v1/about – Create about section (Admin only)
const createAboutSection = async (req, res, next) => {
    const { Title, Description } = req.body;
    const sectionData = { Title, Description };
    let uploadedImagePaths = [];

    if (req.files && req.files.length > 0) {
        uploadedImagePaths = req.files.map(file => `/uploads/about-us/${file.filename}`);
        sectionData.Images = uploadedImagePaths; // Array of paths
    }

    try {
        const aboutSection = await AboutUs.create(sectionData);
        res.status(201).json({ success: true, message: 'About Us section created successfully.', data: aboutSection });
    } catch (error) {
        if (uploadedImagePaths.length > 0) deleteMultipleFilesHelper(uploadedImagePaths);
        next(error);
    }
};

// PUT /api/v1/about/:id – Update about info (Admin only)
const updateAboutInfo = async (req, res, next) => {
    const sectionId = req.params.id;
    const { Title, Description } = req.body;
    const updateData = {};
    if (Title !== undefined) updateData.Title = Title;
    if (Description !== undefined) updateData.Description = Description;

    let newImagePaths = [];
    let oldImagePaths = [];

    try {
        const existingSection = await AboutUs.findById(sectionId);
        if (!existingSection) {
            if (req.files && req.files.length > 0) req.files.forEach(f => deleteUploadedFileHelper(`about-us/${f.filename}`));
            return res.status(404).json({ success: false, message: 'About Us section not found.' });
        }
        oldImagePaths = existingSection.Images || []; // Array of old image paths

        if (req.files && req.files.length > 0) { // New images uploaded, replace old ones
            newImagePaths = req.files.map(file => `/uploads/about-us/${file.filename}`);
            updateData.Images = newImagePaths;
        } else if (req.body.Images !== undefined) { // Client explicitly sends Images array (could be empty to clear, or reordered existing)
            // This requires careful handling. If req.body.Images is an array of strings (paths), use it.
            // If it's null or empty array, it means clear images.
             if (Array.isArray(req.body.Images)) {
                updateData.Images = req.body.Images; // Potentially reordered or subset of existing, or empty
            } else if (req.body.Images === null) {
                updateData.Images = []; // Clear images
            }
            // If req.body.Images is undefined, means don't touch existing images unless new files are uploaded.
        }


        const updatedSection = await AboutUs.updateById(sectionId, updateData);
        if (!updatedSection) {
            if (newImagePaths.length > 0) deleteMultipleFilesHelper(newImagePaths); // Rollback new uploads if update fails
            return res.status(404).json({ success: false, message: 'About Us section not found or update failed.' });
        }

        // Cleanup old images if new ones were set or images were cleared/changed
        if (updateData.Images !== undefined) { // If the Images field was part of the update
            const imagesToDelete = oldImagePaths.filter(oldPath => !updatedSection.Images.includes(oldPath));
            if (imagesToDelete.length > 0) {
                deleteMultipleFilesHelper(imagesToDelete);
            }
        }


        res.status(200).json({ success: true, message: 'About Us section updated successfully.', data: updatedSection });
    } catch (error) {
        if (newImagePaths.length > 0) deleteMultipleFilesHelper(newImagePaths);
        next(error);
    }
};

// DELETE /api/v1/about/:id – Delete about section (Admin only)
const deleteAboutSection = async (req, res, next) => {
    const sectionId = req.params.id;
    try {
        const sectionToDelete = await AboutUs.findById(sectionId);
        if (!sectionToDelete) {
            return res.status(404).json({ success: false, message: 'About Us section not found.' });
        }

        const success = await AboutUs.deleteById(sectionId);
        if (!success) {
            return res.status(500).json({ success: false, message: 'Failed to delete About Us section.' });
        }

        if (sectionToDelete.Images && sectionToDelete.Images.length > 0) {
            deleteMultipleFilesHelper(sectionToDelete.Images);
        }
        res.status(200).json({ success: true, message: 'About Us section deleted successfully.' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAboutInfo,
    getAboutInfoById, // Export if you add the route for it
    createAboutSection,
    updateAboutInfo,
    deleteAboutSection
};
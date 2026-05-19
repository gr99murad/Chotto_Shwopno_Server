// src/controllers/emergency.controller.js
const Emergency = require('../models/emergency.model');

// GET /api/v1/emergency – Get all emergency services (Public)
const getAllEmergencyContacts = async (req, res, next) => {
    try {
        let contacts; 
        if (req.query.type) {
            contacts = await Emergency.findByType(req.query.type);
        } else {
            contacts = await Emergency.findAll();
        }
        res.status(200).json({ success: true, data: contacts });
    } catch (error) {
        next(error);
    }
};



// GET /api/v1/emergency/ By Type [Police, Fire, Ambulance, Other]





// GET /api/v1/emergency/:id - Get single emergency contact (Public)
const getEmergencyContactById = async (req, res, next) => {
    try {
        const contact = await Emergency.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ success: false, message: 'Emergency contact not found.' });
        }
        res.status(200).json({ success: true, data: contact });
    } catch (error) {
        next(error);
    }
};

// POST /api/v1/emergency – Add emergency contact (Admin only)
const addEmergencyContact = async (req, res, next) => {
    try {
        const contact = await Emergency.create(req.body);
        res.status(201).json({ success: true, message: 'Emergency contact added successfully.', data: contact });
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/emergency/:id – Update emergency contact (Admin only)
const updateEmergencyContact = async (req, res, next) => {
    try {
        const updatedContact = await Emergency.updateById(req.params.id, req.body);
        if (!updatedContact) {
            return res.status(404).json({ success: false, message: 'Emergency contact not found or update failed.' });
        }
        res.status(200).json({ success: true, message: 'Emergency contact updated successfully.', data: updatedContact });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/v1/emergency/:id – Delete emergency contact (Admin only)
const deleteEmergencyContact = async (req, res, next) => {
    try {
        const success = await Emergency.deleteById(req.params.id);
        if (!success) {
            return res.status(404).json({ success: false, message: 'Emergency contact not found.' });
        }
        res.status(200).json({ success: true, message: 'Emergency contact deleted successfully.' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllEmergencyContacts,
    getEmergencyContactById,
    addEmergencyContact,
    updateEmergencyContact,
    deleteEmergencyContact,
   
};
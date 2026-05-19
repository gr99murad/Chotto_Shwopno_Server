// src/controllers/advisor.controller.js
const Advisor = require('../models/advisor.model');
const { deleteUploadedFileHelper } = require('../utils/fileUpload');

// GET /api/v1/advisors – List all advisors (Public, with pagination)
const getAllAdvisors = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const pageSize = parseInt(req.query.pageSize, 10) || 10;
    const offset = (page - 1) * pageSize;

    const { totalItems, advisors } = await Advisor.findAll({ limit: pageSize, offset });
    const totalPages = Math.ceil((totalItems || 0) / pageSize);

    res.status(200).json({
      success: true,
      data: advisors,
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

// GET /api/v1/advisors/:id - Get single advisor (Public)
const getAdvisorById = async (req, res, next) => {
  try {
    const advisor = await Advisor.findById(req.params.id);
    if (!advisor) {
      return res.status(404).json({ success: false, message: 'Advisor not found.' });
    }
    res.status(200).json({ success: true, data: advisor });
  } catch (error) {
    next(error);
  }
};

// POST /api/v1/advisors – Add new advisor (Admin only)
const addAdvisor = async (req, res, next) => {
  const { AdvisorName, Designation, Description } = req.body;
  const advisorData = { AdvisorName, Designation, Description };
  let uploadedImagePath;

  if (req.file) {
    uploadedImagePath = `/uploads/advisors/${req.file.filename}`;
    advisorData.Image = uploadedImagePath;
  }

  try {
    const advisor = await Advisor.create(advisorData);
    res.status(201).json({
      success: true,
      message: 'Advisor added successfully.',
      data: advisor
    });
  } catch (error) {
    if (uploadedImagePath) {
      // stored path is "/uploads/..", helper expects relative path without "/uploads/"
      deleteUploadedFileHelper(uploadedImagePath.replace('/uploads/', ''));
    }
    next(error);
  }
};

// PUT /api/v1/advisors/:id – Update advisor (Admin only)
const updateAdvisor = async (req, res, next) => {
  const advisorId = req.params.id;
  const { AdvisorName, Designation, Description } = req.body;

  const updateData = {};
  if (AdvisorName !== undefined) updateData.AdvisorName = AdvisorName;
  if (Designation !== undefined) updateData.Designation = Designation;
  if (Description !== undefined) updateData.Description = Description;

  let newImagePath;
  let oldImagePath;

  try {
    const existingAdvisor = await Advisor.findById(advisorId);
    if (!existingAdvisor) {
      if (req.file) deleteUploadedFileHelper(`advisors/${req.file.filename}`);
      return res.status(404).json({ success: false, message: 'Advisor not found.' });
    }

    oldImagePath = existingAdvisor.Image;

    if (req.file) {
      newImagePath = `/uploads/advisors/${req.file.filename}`;
      updateData.Image = newImagePath;
    } else if (req.body.Image === null || req.body.Image === '') {
      // Explicit request to remove image
      updateData.Image = null;
    }
    // If req.body.Image is undefined, do not change existing image unless a new file is uploaded.

    const updatedAdvisor = await Advisor.updateById(advisorId, updateData);
    if (!updatedAdvisor) {
      // If update failed, cleanup newly uploaded image (if any)
      if (newImagePath && newImagePath !== oldImagePath) {
        deleteUploadedFileHelper(newImagePath.replace('/uploads/', ''));
      }
      return res.status(404).json({ success: false, message: 'Advisor not found or update failed.' });
    }

    // If a new image replaced an old one, delete the old file
    if (newImagePath && oldImagePath && oldImagePath !== newImagePath) {
      deleteUploadedFileHelper(oldImagePath.replace('/uploads/', ''));
    }
    // If image was explicitly removed, delete the old file
    if (updateData.Image === null && oldImagePath) {
      deleteUploadedFileHelper(oldImagePath.replace('/uploads/', ''));
    }

    res.status(200).json({
      success: true,
      message: 'Advisor updated successfully.',
      data: updatedAdvisor
    });
  } catch (error) {
    if (newImagePath) {
      deleteUploadedFileHelper(newImagePath.replace('/uploads/', ''));
    }
    next(error);
  }
};

// DELETE /api/v1/advisors/:id – Remove advisor (Admin only)
const removeAdvisor = async (req, res, next) => {
  const advisorId = req.params.id;
  try {
    const advisorToDelete = await Advisor.findById(advisorId);
    if (!advisorToDelete) {
      return res.status(404).json({ success: false, message: 'Advisor not found.' });
    }

    const success = await Advisor.deleteById(advisorId);
    if (!success) {
      return res.status(500).json({ success: false, message: 'Failed to remove advisor.' });
    }

    if (advisorToDelete.Image) {
      deleteUploadedFileHelper(advisorToDelete.Image.replace('/uploads/', ''));
    }

    res.status(200).json({ success: true, message: 'Advisor removed successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAdvisors,
  getAdvisorById,
  addAdvisor,
  updateAdvisor,
  removeAdvisor
};

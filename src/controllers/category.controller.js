// src/controllers/category.controller.js
const Category = require('../models/category.model');

// GET /api/v1/categories – Get all categories (Public)
const getAllCategories = async (req, res, next) => {
    try {
        const categories = await Category.findAll();
        res.status(200).json({ success: true, data: categories });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/categories/:id - Get single category (Public) - If needed for detail view
const getCategoryById = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ success: false, message: 'Category not found.' });
        }
        res.status(200).json({ success: true, data: category });
    } catch (error) {
        next(error);
    }
};

// POST /api/v1/categories – Create a category (Admin only)
const createCategory = async (req, res, next) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json({ success: true, message: 'Category created successfully.', data: category });
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/categories/:id – Update category (Admin only)
const updateCategory = async (req, res, next) => {
    try {
        const updatedCategory = await Category.updateById(req.params.id, req.body);
        if (!updatedCategory) {
            return res.status(404).json({ success: false, message: 'Category not found or update failed.' });
        }
        res.status(200).json({ success: true, message: 'Category updated successfully.', data: updatedCategory });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/v1/categories/:id – Delete category (Admin only)
const deleteCategory = async (req, res, next) => {
    try {
        const success = await Category.deleteById(req.params.id);
        if (!success) {
            return res.status(404).json({ success: false, message: 'Category not found.' });
        }
        res.status(200).json({ success: true, message: 'Category deleted successfully.' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
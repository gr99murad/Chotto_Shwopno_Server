// src/routes/v1/category.routes.js
const express = require('express');
const categoryController = require('../../controllers/category.controller');
const { protect, authorize } = require('../../middlewares/auth.middleware');
const { idParamValidator, categoryValidator, handleValidationErrors } = require('../../utils/validators');

const router = express.Router();

// GET /api/v1/categories – Get all categories (Public)
router.get('/', categoryController.getAllCategories);

// GET /api/v1/categories/:id – Get single category (Public)
router.get(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    categoryController.getCategoryById
);


// --- Admin Only Routes ---
router.use(protect, authorize('Admin'));

// POST /api/v1/categories – Create a category
router.post(
    '/',
    categoryValidator,
    handleValidationErrors,
    categoryController.createCategory
);

// PUT /api/v1/categories/:id – Update category
router.put(
    '/:id',
    idParamValidator,
    categoryValidator,
    handleValidationErrors,
    categoryController.updateCategory
);

// DELETE /api/v1/categories/:id – Delete category
router.delete(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    categoryController.deleteCategory
);

module.exports = router;
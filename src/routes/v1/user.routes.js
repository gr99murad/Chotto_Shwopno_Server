// src/routes/v1/user.routes.js
const express = require('express');
const userController = require('../../controllers/user.controller');
const { protect, authorize, allowSelfOrAdmin } = require('../../middlewares/auth.middleware');
const {
    idParamValidator,
    userUpdateValidator,
    adminUserCreateValidator,
    adminUserUpdateValidator,
    handleValidationErrors
} = require('../../utils/validators');
const { uploadProfilePic } = require('../../utils/fileUpload');

const router = express.Router();

// All routes require authentication
router.use(protect);

// GET /api/v1/users – Get all users (Admin only)
router.get(
    '/',
    authorize('Admin'),
    userController.getAllUsers
);

// POST /api/v1/users – Create new user (Admin only)
router.post(
    '/',
    authorize('Admin'),
    uploadProfilePic,
    adminUserCreateValidator,
    handleValidationErrors,
    userController.createUserByAdmin
);

// GET /api/v1/users/:id – Get a single user (Admin or self)
router.get(
    '/:id',
    idParamValidator,
    handleValidationErrors,
    allowSelfOrAdmin,
    userController.getUserById
);

// PUT /api/v1/users/:id – Update user (Admin or self)
router.put(
    '/:id',
    uploadProfilePic,
    idParamValidator,
    allowSelfOrAdmin,
    (req, res, next) => {
        const validations =
            req.user.Role === 'Admin'
                ? adminUserUpdateValidator
                : userUpdateValidator;

        Promise.all(
            validations.map(validation => validation.run(req))
        ).then(() => next()).catch(next);
    },
    handleValidationErrors,
    userController.updateUser
);

// DELETE /api/v1/users/:id – Delete user (Admin only)
router.delete(
    '/:id',
    authorize('Admin'),
    idParamValidator,
    handleValidationErrors,
    userController.deleteUser
);

module.exports = router;

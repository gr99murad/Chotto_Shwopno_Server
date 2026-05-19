// src/routes/v1/mailService.routes.js
const express = require('express');
const mailServiceController = require('../../controllers/mailService.controller');
const { protect, authorize } = require('../../middlewares/auth.middleware');
const { idParamValidator, mailServiceCredentialsValidator, handleValidationErrors } = require('../../utils/validators');

const router = express.Router();

// These routes are for managing the application's email sending credentials. Highly sensitive.
router.use(protect, authorize('Admin')); // All routes here are Admin only

// POST /api/v1/mail-service/credentials – Create or update the primary mail service credential
router.post(
    '/credentials',
    mailServiceCredentialsValidator,
    handleValidationErrors,
    mailServiceController.upsertMailServiceCredential // Creates or updates the one primary credential
);

// GET /api/v1/mail-service/credentials – Get configured mail service credential (no password)
router.get(
    '/credentials',
    mailServiceController.getMailServiceConfiguration
);

// PUT /api/v1/mail-service/credentials/:id – Update specific credentials by ID
// This matches original API "PUT /api/v1/children/:id" structure if managing multiple.
router.put(
    '/credentials/:id',
    idParamValidator,
    mailServiceCredentialsValidator,
    handleValidationErrors,
    mailServiceController.updateMailServiceCredentialById
);

// DELETE /api/v1/mail-service/credentials/:id - Delete specific credential by ID
router.delete(
    '/credentials/:id',
    idParamValidator,
    handleValidationErrors,
    mailServiceController.deleteMailServiceCredentialById
);


// POST /api/v1/mail-service/send-test-email - (Admin only endpoint for testing)
router.post(
    '/send-test-email',
    // Basic validation for test email payload
    (req, res, next) => {
        const { to, subject, text, html } = req.body;
        if (!to || !subject || (!text && !html)) {
            return res.status(400).json({ success: false, message: "Test email requires 'to', 'subject', and 'text' or 'html'."});
        }
        next();
    },
    mailServiceController.sendTestEmailController
);

module.exports = router;
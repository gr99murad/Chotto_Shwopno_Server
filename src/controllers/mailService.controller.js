// src/controllers/mailService.controller.js
const MailService = require('../models/mailService.model');
const { initializeMailer, sendEmail } = require('../utils/mailer');

// Controller to manage mail service credentials (stored in SaveChildren table)
// These are the credentials YOUR APP uses to send emails.

// POST /api/v1/mail-service/credentials - Admin creates/updates the mail sending credential
const upsertMailServiceCredential = async (req, res, next) => {
    // This endpoint will create if no credential exists, or update the existing one.
    // Assumes a single primary sending account for the application.
    try {
        const credential = await MailService.upsertCredential(req.body); // model handles insert or update
        await initializeMailer(); // Re-initialize mailer with new/updated credentials
        const message = credential.created ? 'Mail service credential created successfully.' : 'Mail service credential updated successfully.';
        res.status(credential.created ? 201 : 200).json({ success: true, message, data: { id: credential.id, Mail: credential.Mail } });
    } catch (error) {
        next(error);
    }
};


// GET /api/v1/mail-service/credentials - Admin views configured credential (without password)
const getMailServiceConfiguration = async (req, res, next) => {
    try {
        const config = await MailService.getConfiguration(); // Gets Mail and ID, no password
        if (!config) {
            return res.status(404).json({ success: false, message: 'Mail service credential not configured yet.' });
        }
        res.status(200).json({ success: true, data: config });
    } catch (error) {
        next(error);
    }
};

// The API list has PUT /api/v1/children/:id (renamed to /mail-service/credentials/:id)
// This implies managing specific entries by ID, even if practically only one is used.
const updateMailServiceCredentialById = async (req, res, next) => {
    const credentialId = req.params.id;
    try {
        const existing = await MailService.findById(credentialId); // findById in model *does* fetch password for internal use
        if (!existing) {
            return res.status(404).json({ success: false, message: 'Mail service credential not found by this ID.'});
        }
        const updatedCredential = await MailService.updateById(credentialId, req.body); // updateById in model returns no password
        if (!updatedCredential) {
            return res.status(500).json({ success: false, message: 'Failed to update mail service credential.' });
        }
        await initializeMailer();
        res.status(200).json({ success: true, message: 'Mail service credential updated successfully.', data: updatedCredential });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/v1/mail-service/credentials/:id - Admin removes a specific credential
const deleteMailServiceCredentialById = async (req, res, next) => {
     const credentialId = req.params.id;
    try {
        const existing = await MailService.findById(credentialId);
        if (!existing) {
            return res.status(404).json({ success: false, message: 'Mail service credential not found by this ID.'});
        }
        const success = await MailService.deleteById(credentialId);
        if(!success) {
            return res.status(500).json({ success: false, message: 'Failed to delete mail service credential.' });
        }
        await initializeMailer(); // Re-initialize, might clear transporter if no creds left
        res.status(200).json({ success: true, message: 'Mail service credential deleted successfully.' });
    } catch (error) {
        next(error);
    }
};


// POST /api/v1/mail-service/send-test-email (Admin only for testing)
const sendTestEmailController = async (req, res, next) => {
    const { to, subject, text, html } = req.body;
    if (!to || !subject || (!text && !html)) {
        return res.status(400).json({ success: false, message: "Missing 'to', 'subject', or 'text/html' for test email."});
    }
    try {
        const result = await sendEmail({ to, subject, text, html });
        if (result.success) {
            res.status(200).json({ success: true, message: 'Test email dispatched.', data: result });
        } else {
            res.status(500).json({ success: false, message: 'Failed to dispatch test email.', error: result.message });
        }
    } catch (error) {
        next(error);
    }
};


module.exports = {
    upsertMailServiceCredential,    // For initial setup / primary credential update
    getMailServiceConfiguration,    // To view current primary config (no password)
    updateMailServiceCredentialById,// To update a specific credential by ID
    deleteMailServiceCredentialById,// To delete a specific credential by ID
    sendTestEmailController
};
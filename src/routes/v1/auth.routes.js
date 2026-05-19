// src/routes/v1/auth.routes.js
const express = require('express');
const { registerUser, loginUser } = require('../../controllers/auth.controller');
const { googleLogin, facebookLogin } = require('../../controllers/social.controller');
const { userRegistrationValidator, userLoginValidator, handleValidationErrors } = require('../../utils/validators');
const { uploadProfilePic } = require('../../utils/fileUpload');

const router = express.Router();

// Traditional: Register + Login
router.post(
    '/register',
    uploadProfilePic,
    userRegistrationValidator,
    handleValidationErrors,
    registerUser
);

router.post(
    '/login',
    userLoginValidator,
    handleValidationErrors,
    loginUser
);

// Social: Token-based Google + Facebook
router.post('/google', googleLogin);       // body: { idToken }
router.post('/facebook', facebookLogin);   // body: { accessToken }

module.exports = router;

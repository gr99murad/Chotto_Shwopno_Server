// src/controllers/auth.controller.js
const User = require('../models/user.model');
const { comparePassword, generateToken } = require('../utils/auth');
// Removed validationResult import, as it's handled by a middleware in routes now.

const registerUser = async (req, res, next) => {
    // Validation errors are handled by 'handleValidationErrors' middleware in routes.
    const { Email, Password, Name, PhoneNumber, Gender, Location, TeacherOrStudentID, BloodDonor, Volunteer } = req.body;
    // Log the incoming registration attempt (excluding password)
    console.log(`[REGISTER] Attempt:`, { Email, Name, PhoneNumber, Gender, Location, TeacherOrStudentID, BloodDonor, Volunteer });
    try {
        // Check for missing required fields and collect which ones are missing
        const missingFields = [];
        if (!Name) missingFields.push('Name');
        if (!Email) missingFields.push('Email');
        if (!Password) missingFields.push('Password');
        if (!PhoneNumber) missingFields.push('PhoneNumber');
        if (missingFields.length > 0) {
            console.warn(`[REGISTER] 400 - Missing required fields:`, missingFields);
            return res.status(400).json({ success: false, message: `Missing required field(s): ${missingFields.join(', ')}` });
        }

        const existingUser = await User.findByEmail(Email);
        if (existingUser) {
            console.warn(`[REGISTER] 409 - User already exists with email: ${Email}`);
            return res.status(409).json({ success: false, message: 'User already exists with this email.' });
        }

        const userData = { Name, PhoneNumber, Email, Password, Gender, Location, TeacherOrStudentID, BloodDonor, Volunteer, Role: 'User' }; // Default role is User
        if (req.file) {
            userData.Image = `/uploads/profile-pics/${req.file.filename}`;
        }

        const user = await User.create(userData);
        const tokenPayload = { userId: user.UniqueID, email: user.Email, role: user.Role };
        const token = generateToken(tokenPayload);

        console.log(`[REGISTER] 201 - User registered successfully: ${Email}`);
        res.status(201).json({
            success: true,
            message: 'User registered successfully.',
            data: { token }
        });
    } catch (error) {
        // If image was uploaded but DB insert failed, cleanup image
        if (req.file && error.code !== 'ER_DUP_ENTRY') { // Don't delete if it's just a duplicate user error
             const { deleteUploadedFileHelper } = require('../utils/fileUpload');
             deleteUploadedFileHelper(`profile-pics/${req.file.filename}`);
        }
        console.error(`[REGISTER] Error:`, error);
        next(error);
    }
};

const loginUser = async (req, res, next) => {
    const { Email, Password } = req.body;
    try {
        const user = await User.findByEmail(Email);
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const isMatch = await comparePassword(Password, user.Password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const tokenPayload = { userId: user.UniqueID, email: user.Email, role: user.Role };
        const token = generateToken(tokenPayload);

        // Exclude password from the user object returned
        const { Password: _, ...loggedInUser } = user;

        res.status(200).json({
            success: true,
            message: 'Login successful.',
            data: { user: loggedInUser, token }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUser,
    loginUser
};
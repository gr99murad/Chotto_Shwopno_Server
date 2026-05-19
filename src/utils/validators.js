// src/utils/validators.js
const { body, param, query } = require('express-validator');
const { validationResult } = require('express-validator'); // For handling results

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // Pass to error handler, or return directly
        const error = new Error('Validation failed.');
        error.statusCode = 400;
        error.errors = errors.array();
        return next(error); // Pass to global error handler
        // Or: return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
};


const idParamValidator = [
    param('id').isInt({ min: 1 }).withMessage('ID must be a positive integer.')
];

const userRegistrationValidator = [
    body('Name').notEmpty().withMessage('Name is required.').isString().trim().isLength({ min: 2, max: 100 }),
    body('PhoneNumber').notEmpty().withMessage('Phone number is required.').isString().trim().isMobilePhone('any', { strictMode: false }).withMessage('Invalid phone number format.'),
    body('Email').isEmail().withMessage('Valid email is required.').normalizeEmail(),
    body('Password').isLength({ min: 6, max: 100 }).withMessage('Password must be between 6 and 100 characters long.'),
    body('Gender').optional().isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender.'),
    body('Location').optional({nullable: true, checkFalsy: true}).isString().trim().isLength({ max: 255 }),
    body('TeacherOrStudentID').optional({nullable: true, checkFalsy: true}).isString().trim().isLength({ max: 100 }),
    body('BloodDonor').optional().isBoolean().withMessage('BloodDonor must be a boolean.'),
    body('Volunteer').optional().isBoolean().withMessage('Volunteer must be a boolean.'),
    // Role is usually set by admin or defaults, not directly by user on public registration
];

const userLoginValidator = [
    body('Email').isEmail().withMessage('Valid email is required.').normalizeEmail(),
    body('Password').notEmpty().withMessage('Password is required.')
];

const userUpdateValidator = [ // For user self-update or admin update
    body('Name').optional().isString().trim().isLength({ min: 2, max: 100 }),
    body('PhoneNumber').optional().isString().trim().isMobilePhone('any', { strictMode: false }).withMessage('Invalid phone number format.'),
    body('Gender').optional().isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender.'),
    body('Location').optional({nullable: true, checkFalsy: true}).isString().trim().isLength({ max: 255 }),
    body('TeacherOrStudentID').optional({nullable: true, checkFalsy: true}).isString().trim().isLength({ max: 100 }),
    body('BloodDonor').optional().isBoolean().withMessage('BloodDonor must be a boolean.'),
    body('Volunteer').optional().isBoolean().withMessage('Volunteer must be a boolean.'),
    // Admin-only fields like 'Role' should be validated separately or in an admin-specific validator
];

const adminUserCreateValidator = [ // For admin creating users
    ...userRegistrationValidator, // Reuse registration rules
    body('Role').optional().isIn(['User', 'Admin']).withMessage('Invalid role. Must be User or Admin.')
];
const adminUserUpdateValidator = [ // For admin updating users
    ...userUpdateValidator,
    body('Role').optional().isIn(['User', 'Admin']).withMessage('Invalid role. Must be User or Admin.')
];


const aboutUsValidator = [
    body('Title').notEmpty().withMessage('Title is required.').isString().trim().isLength({ min: 3, max: 100 }),
    body('Description').optional({ checkFalsy: true }).isString().trim(),
    // Images are handled by multer, path stored as string/JSON string
];

const advisorValidator = [
    body('Title').notEmpty().withMessage('Title is required.').isString().trim().isLength({ min: 3, max: 100 }),
    body('Description').optional({ checkFalsy: true }).isString().trim(),
];

const categoryValidator = [
    body('Title').notEmpty().withMessage('Title is required.').isString().trim().isLength({ min: 3, max: 100 }),
    body('Description').optional({ checkFalsy: true }).isString().trim(),
    body('NoOfCategory').optional({ checkFalsy: true }).isInt({ min: 0 }).withMessage('NoOfCategory must be a non-negative integer.')
];

const campaignValidator = [
    body('Title').notEmpty().withMessage('Title is required.').isString().trim().isLength({ min: 3, max: 100 }),
    body('Description').optional({ checkFalsy: true }).isString().trim(),
];

const mailServiceCredentialsValidator = [
    body('Mail').isEmail().withMessage('Valid email is required for Mail.').normalizeEmail(),
    body('Password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long (this is the actual email account password).')
];

const emergencyValidator = [
    body('Title').notEmpty().withMessage('Title is required.').isString().trim().isLength({ min: 3, max: 100 }),
    body('Location').optional({ checkFalsy: true }).isString().trim().isLength({ max: 255 }),
    body('PhoneNumbers').notEmpty().withMessage('PhoneNumbers are required.').isString().trim().isLength({ max: 100 }), // e.g., "01xxx, 02xxx"
    body('Type').notEmpty().isIn(['Police', 'Ambulance', 'Fire Service']).withMessage('Invalid Type. Must be Police, Ambulance, or Fire Service.')
];

const paginationValidator = [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer.').toInt(),
    query('pageSize').optional().isInt({ min: 1, max: 100 }).withMessage('Page size must be between 1 and 100.').toInt()
];

module.exports = {
    handleValidationErrors, // Middleware to call after validation chains
    idParamValidator,
    userRegistrationValidator,
    userLoginValidator,
    userUpdateValidator,
    adminUserCreateValidator,
    adminUserUpdateValidator,
    aboutUsValidator,
    advisorValidator,
    categoryValidator,
    campaignValidator,
    mailServiceCredentialsValidator,
    emergencyValidator,
    paginationValidator
};
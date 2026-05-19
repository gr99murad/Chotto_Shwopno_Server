// src/middlewares/auth.middleware.js
const { verifyToken } = require('../utils/auth');
const { pool } = require('../config/db.config');

const protect = async (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
        try {
            token = authHeader.split(' ')[1];
            const decoded = verifyToken(token);

            if (!decoded || !decoded.userId) {
                return res.status(401).json({
                    success: false,
                    message: 'Not authorized, token failed (invalid payload).'
                });
            }

            // Fetch user details including role, ensure user is active/exists
            const [rows] = await pool.query(
                'SELECT UniqueID, Name, Email, Role FROM Users WHERE UniqueID = ?',
                [decoded.userId]
            );

            if (rows.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Not authorized, user not found.'
                });
            }

            req.user = rows[0]; // Attach user object: { UniqueID, Name, Email, Role }
            next();
        } catch (error) {
            console.error('Auth middleware error:', error.message);
            if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({
                    success: false,
                    message: 'Not authorized, malformed token.'
                });
            }
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                    success: false,
                    message: 'Not authorized, token expired.'
                });
            }
            return res.status(401).json({
                success: false,
                message: 'Not authorized, token processing error.'
            });
        }
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized, no token provided.'
        });
    }
};

// Role-based authorization middleware
// Usage: authorize('Admin') or authorize('Admin', 'Editor')
const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.Role) {
            return res.status(403).json({
                success: false,
                message: 'Forbidden: User role not found.'
            });
        }
        if (!allowedRoles.includes(req.user.Role)) {
            return res.status(403).json({
                success: false,
                message: `Forbidden: Your role ('${req.user.Role}') is not authorized to access this resource. Required roles: ${allowedRoles.join(' or ')}.`
            });
        }
        next();
    };
};

// Allow access if user is Admin or accessing their own record
const allowSelfOrAdmin = (req, res, next) => {
    const targetId = parseInt(req.params.id, 10);

    if (isNaN(targetId)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid user ID.'
        });
    }

    if (req.user.Role === 'Admin' || req.user.UniqueID === targetId) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: 'Forbidden: You are not authorized to access this resource.'
    });
};

module.exports = {
    protect,
    authorize,
    allowSelfOrAdmin
};

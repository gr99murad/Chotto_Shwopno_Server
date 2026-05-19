// src/utils/auth.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1d';

if (!JWT_SECRET) {
    console.error("FATAL ERROR: JWT_SECRET is not defined. Please set it in your .env file.");
    process.exit(1);
}

const hashPassword = async (password) => {
    if (!password || typeof password !== 'string') {
        throw new Error("Password must be a non-empty string for hashing.");
    }
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
};

const comparePassword = async (plainPassword, hashedPassword) => {
    if (!plainPassword || !hashedPassword) return false;
    return bcrypt.compare(plainPassword, hashedPassword);
};

const generateToken = (payload) => {
    if (!payload || typeof payload !== 'object') {
        throw new Error("Token payload must be a non-empty object.");
    }
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};

const verifyToken = (token) => {
    if (!token) return null;
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        // console.error("Token verification failed:", error.name); // Log specific JWT error if needed
        return null; // Let auth.middleware handle specific error messages
    }
};

module.exports = {
    hashPassword,
    comparePassword,
    generateToken,
    verifyToken
};
// src/routes/index.js
const express = require('express');
const v1Routes = require('./v1'); // Ensure this path is correct for v1 index

const router = express.Router();

// Mount v1 routes
router.use('/v1', v1Routes);

// Optional: A simple test route for the /api base
router.get('/', (req, res) => {
    res.json({ message: 'Welcome to Chotto Showpno API - Base /api Endpoint' });
});

module.exports = router;
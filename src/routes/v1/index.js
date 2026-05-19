// src/routes/v1/index.js
const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const volunteerRoutes = require('./volunteer.routes');
const bloodDonorRoutes = require('./bloodDonor.routes');
const aboutUsRoutes = require('./aboutUs.routes');
const advisorRoutes = require('./advisor.routes');
const categoryRoutes = require('./category.routes');
const campaignRoutes = require('./campaign.routes');
const mailServiceRoutes = require('./mailService.routes');
const emergencyRoutes = require('./emergency.routes');
const hostelRoutes = require('./hostel.routes');
const migrateRoutes = require('./migrate.routes');

const router = express.Router();

const defaultMessage = (entity) => (req, res) => res.json({ message: `Welcome to ${entity} v1 routes`});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/volunteers', volunteerRoutes);
router.use('/blood-donors', bloodDonorRoutes); 
router.use('/about', aboutUsRoutes);
router.use('/advisors', advisorRoutes);
router.use('/categories', categoryRoutes);
router.use('/campaigns', campaignRoutes);
router.use('/mail-service', mailServiceRoutes); 
router.use('/emergency', emergencyRoutes);
router.use('/hostels', hostelRoutes);
router.use('/migrate', migrateRoutes);

// A simple health check for v1 itself
router.get('/health', (req, res) => res.status(200).json({ status: 'UP', message: 'API v1 is healthy', timestamp: new Date().toISOString() }));
router.get('/', defaultMessage('Chotto Showpno API'));


module.exports = router;
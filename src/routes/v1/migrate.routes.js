const express = require('express');
const { triggerMigration, dropDatabase, dropAllTables } = require('../../controllers/migrate.controller');

const router = express.Router();

// POST /api/v1/migrate/trigger
router.post('/trigger', triggerMigration);
// POST /api/v1/migrate/drop-database
router.post('/drop-database', dropDatabase);
// POST /api/v1/migrate/drop-tables
router.post('/drop-tables', dropAllTables);

module.exports = router; 
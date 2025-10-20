const express = require('express');
const router = express.Router();

// Import all routes
router.use('/articles', require('./articleRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/contacts', require('./contactRoutes'));

module.exports = router;
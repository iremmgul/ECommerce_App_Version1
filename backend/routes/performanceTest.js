const express = require('express');
const router = express.Router();
const performanceTestController = require("../controllers/performansTestSequelize");

// Performance test routes
router.get('/query-performance', performanceTestController.queryPerformanceTest);

module.exports = router;
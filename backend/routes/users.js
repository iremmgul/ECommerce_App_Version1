const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/authMiddleware');

router.get('/users/:username', authenticateToken, userController.getUserByUsername);

module.exports = router;

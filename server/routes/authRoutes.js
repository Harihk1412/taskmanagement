// server/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { signup, loginUser } = require('../controllers/authController');

// Routes definitions
router.post('/signup', signup);
router.post('/login', loginUser);

module.exports = router;
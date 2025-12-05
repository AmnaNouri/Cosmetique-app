// backend/routes/auth.routes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authenticateToken = require('../middleware/auth.middleware'); // middleware pour vérifier le token

router.post('/login', authController.login);
router.post('/signup', authController.signup);
router.get('/me', authenticateToken, authController.getCurrentUser);


module.exports = router;

// backend/routes/cart.routes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const cartCtrl = require('../controllers/cart.controller');

// Toutes les routes nécessitent l'authentification
router.post('/add', auth, cartCtrl.addToCart);
router.get('/items', auth, cartCtrl.getCartItems);
router.delete('/items/:itemId', auth, cartCtrl.removeFromCart);

module.exports = router;
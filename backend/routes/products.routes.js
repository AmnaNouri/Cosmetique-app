const express = require('express');
const router = express.Router();
const productController = require("../controllers/products.controller");
const authMiddleware = require("../middleware/auth.middleware");
const isAdmin = require("../middleware/admin.middleware");

// PUBLIC
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// ADMIN
router.post('/', authMiddleware, isAdmin, productController.createProduct);
router.put('/:id', authMiddleware, isAdmin, productController.updateProduct);
router.delete('/:id', authMiddleware, isAdmin, productController.deleteProduct);

module.exports = router;

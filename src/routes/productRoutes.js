// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const productController = require('../controllers/productController');
const { body } = require('express-validator');

const router = express.Router();

// Public
router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);

// Admin/Manager only
router.post('/', auth, authorize('admin', 'manager'), [
  body('title').notEmpty(),
  body('price').isNumeric(),
], productController.createProduct);

router.put('/:id', auth, authorize('admin', 'manager'), productController.updateProduct);
router.delete('/:id', auth, authorize('admin', 'manager'), productController.deleteProduct);

module.exports = router;
// ...existing code...

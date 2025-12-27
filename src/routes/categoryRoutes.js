// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const categoryController = require('../controllers/categoryController');
const { body } = require('express-validator');

const router = express.Router();

router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategory);

router.post('/', auth, authorize('admin', 'manager'), [
  body('name').notEmpty(),
], categoryController.createCategory);

router.put('/:id', auth, authorize('admin', 'manager'), categoryController.updateCategory);
router.delete('/:id', auth, authorize('admin', 'manager'), categoryController.deleteCategory);

module.exports = router;
// ...existing code...

// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const orderController = require('../controllers/orderController');

const router = express.Router();

// User: create order
router.post('/', auth, authorize('user', 'admin', 'manager'), orderController.createOrder);
// User: get own orders (to be implemented)
// Admin/Manager: get all orders
router.get('/', auth, authorize('admin', 'manager'), orderController.getOrders);
router.get('/:id', auth, authorize('admin', 'manager', 'user'), orderController.getOrder);
router.put('/:id', auth, authorize('admin', 'manager'), orderController.updateOrder);
router.delete('/:id', auth, authorize('admin', 'manager'), orderController.deleteOrder);

module.exports = router;
// ...existing code...

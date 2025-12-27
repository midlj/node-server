// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const cartController = require('../controllers/cartController');

const router = express.Router();

router.get('/', auth, authorize('user', 'admin', 'manager'), cartController.getCart);
router.post('/add', auth, authorize('user', 'admin', 'manager'), cartController.addToCart);
router.post('/remove', auth, authorize('user', 'admin', 'manager'), cartController.removeFromCart);
router.post('/clear', auth, authorize('user', 'admin', 'manager'), cartController.clearCart);

module.exports = router;
// ...existing code...

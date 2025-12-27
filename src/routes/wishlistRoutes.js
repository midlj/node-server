// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const wishlistController = require('../controllers/wishlistController');

const router = express.Router();

router.get('/', auth, authorize('user', 'admin', 'manager'), wishlistController.getWishlist);
router.post('/add', auth, authorize('user', 'admin', 'manager'), wishlistController.addToWishlist);
router.post('/remove', auth, authorize('user', 'admin', 'manager'), wishlistController.removeFromWishlist);

module.exports = router;
// ...existing code...

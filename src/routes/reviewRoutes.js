// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const reviewController = require('../controllers/reviewController');

const router = express.Router();

router.get('/', reviewController.getReviews);
router.get('/:id', reviewController.getReview);
router.post('/', auth, authorize('user', 'admin', 'manager'), reviewController.createReview);
router.put('/:id', auth, authorize('user', 'admin', 'manager'), reviewController.updateReview);
router.delete('/:id', auth, authorize('user', 'admin', 'manager'), reviewController.deleteReview);

module.exports = router;
// ...existing code...

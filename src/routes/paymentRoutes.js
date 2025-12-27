// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

const router = express.Router();

router.get('/', auth, authorize('admin', 'manager'), paymentController.getPayments);
router.get('/:id', auth, authorize('admin', 'manager', 'user'), paymentController.getPayment);
router.post('/', auth, authorize('user', 'admin', 'manager'), paymentController.createPayment);
router.put('/:id', auth, authorize('admin', 'manager'), paymentController.updatePayment);
router.delete('/:id', auth, authorize('admin', 'manager'), paymentController.deletePayment);

module.exports = router;
// ...existing code...

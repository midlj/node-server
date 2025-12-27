// ...existing code...
const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const userController = require('../controllers/userController');

const router = express.Router();

// Admin: get all users
router.get('/', auth, authorize('admin'), userController.getUsers);
// Admin/User: get, update, delete user by id
router.get('/:id', auth, authorize('admin', 'user'), userController.getUser);
router.put('/:id', auth, authorize('admin', 'user'), userController.updateUser);
router.delete('/:id', auth, authorize('admin'), userController.deleteUser);

module.exports = router;
// ...existing code...

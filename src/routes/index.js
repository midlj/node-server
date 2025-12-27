const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
router.use('/auth', authRoutes);

const productRoutes = require('./productRoutes');
router.use('/products', productRoutes);

const categoryRoutes = require('./categoryRoutes');
router.use('/categories', categoryRoutes);

const orderRoutes = require('./orderRoutes');
router.use('/orders', orderRoutes);

const userRoutes = require('./userRoutes');
router.use('/users', userRoutes);

const reviewRoutes = require('./reviewRoutes');
router.use('/reviews', reviewRoutes);

const paymentRoutes = require('./paymentRoutes');
router.use('/payments', paymentRoutes);

const cartRoutes = require('./cartRoutes');
router.use('/cart', cartRoutes);

const wishlistRoutes = require('./wishlistRoutes');
router.use('/wishlist', wishlistRoutes);

// Example: router.use('/auth', require('./authRoutes'));
// Add all resource routes here

// Test route
router.get('/test', (req, res) => {
  res.status(200).json({ message: "Test route working!" });
});

module.exports = router;

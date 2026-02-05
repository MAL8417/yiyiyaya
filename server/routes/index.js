const express = require('express');
const router = express.Router();

const shopRoutes = require('./shop');
const categoryRoutes = require('./category');
const productRoutes = require('./product');
const adminRoutes = require('./admin');
const uploadRoutes = require('./upload');

router.use('/shop', shopRoutes);
router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);
router.use('/admin', adminRoutes);
router.use('/upload', uploadRoutes);

module.exports = router;

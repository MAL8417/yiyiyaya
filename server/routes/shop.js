const express = require('express');
const router = express.Router();
const shopController = require('../controllers/shopController');
const authMiddleware = require('../middleware/auth');

router.get('/info', shopController.getShopInfo);
router.put('/info', authMiddleware, shopController.updateShopInfo);

module.exports = router;

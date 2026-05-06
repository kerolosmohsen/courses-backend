const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/orderController');

// مش محتاج auth middleware لأن مفيش login
router.post('/create', createOrder);

module.exports = router;
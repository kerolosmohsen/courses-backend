const express = require('express');
const router  = express.Router();
const { handleFawateerakWebhook } = require('../controllers/webhookController');
const { verifyWebhookSignature }  = require('../middlewares/webhookMiddleware');

router.post('/fawateerak', verifyWebhookSignature, handleFawateerakWebhook);

module.exports = router;
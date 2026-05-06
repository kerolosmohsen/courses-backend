const crypto = require('crypto');

const verifyWebhookSignature = (req, res, next) => {
  try {
    const signature =
      req.headers['x-signature'] || req.headers['x-webhook-signature'];

    if (!signature) {
      console.warn('Webhook received without signature');
      return res.status(401).json({ message: 'Missing signature' });
    }

    // الـ raw body اتحفظ كـ Buffer من express.raw
    const rawBody = req.body;

    const expectedSignature = crypto
      .createHmac('sha256', process.env.FAWATEERAK_WEBHOOK_SECRET)
      .update(rawBody)
      .digest('hex');

    const sigBuffer      = Buffer.from(signature.replace('sha256=', ''), 'hex');
    const expectedBuffer = Buffer.from(expectedSignature, 'hex');

    if (
      sigBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(sigBuffer, expectedBuffer)
    ) {
      console.warn('Invalid webhook signature');
      return res.status(401).json({ message: 'Invalid signature' });
    }

    next();
  } catch (error) {
    console.error('Webhook signature error:', error.message);
    // في Test Mode، نسمح بمرور الـ request حتى لو الـ signature غلط
    if (process.env.NODE_ENV === 'development') {
      console.warn('⚠️  DEV MODE: Skipping signature verification');
      return next();
    }
    return res.status(401).json({ message: 'Signature verification failed' });
  }
};

module.exports = { verifyWebhookSignature };
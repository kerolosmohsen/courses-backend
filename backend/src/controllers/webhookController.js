const Order = require('../models/Order');
const { sendPaymentNotification } = require('../services/emailService');

const handleFawateerakWebhook = async (req, res) => {
  try {
    // الـ body جاي كـ Buffer من express.raw — نحوله لـ JSON
    const payload = JSON.parse(req.body.toString());

    console.log('📩 Webhook received:', JSON.stringify(payload, null, 2));

    // ⚠️ الأسماء دي حسب documentation فواتيرك — تحقق منها
    const {
      id: invoiceId,
      status,
      reference_id,
    } = payload;

    if (!invoiceId || !status || !reference_id) {
      console.warn('Webhook missing required fields');
      return res.status(200).json({ message: 'Missing fields, ignored' });
    }

    // دور على الـ Order بالـ reference_id (ده الـ _id بتاعنا)
    const order = await Order.findById(reference_id);

    if (!order) {
      console.warn('Order not found:', reference_id);
      return res.status(200).json({ message: 'Order not found, ignored' });
    }

    // لو اتعالج قبل كده، تجاهل
    if (order.status === 'paid') {
      console.log('Order already paid, ignoring duplicate');
      return res.status(200).json({ message: 'Already processed' });
    }

    if (status === 'paid') {
      // تحديث الـ Order
      order.status = 'paid';
      order.paidAt = new Date();
      order.webhookPayload = payload;
      await order.save();

      console.log(`✅ Order ${order._id} marked as PAID`);

      // بعت إيميل للأكاديمية
      try {
        await sendPaymentNotification({
          customerName:  order.customerName,
          customerEmail: order.customerEmail,
          courseTitle:   order.courseTitle,
          amount:        order.amount,
          currency:      order.currency,
          orderId:       order._id,
        });
      } catch (emailError) {
        // لو الإيميل فشل، مش هيوقف الـ Webhook
        console.error('Email failed:', emailError.message);
      }

    } else if (status === 'failed' || status === 'expired') {
      order.status = status;
      order.webhookPayload = payload;
      await order.save();
      console.log(`❌ Order ${order._id} marked as ${status}`);
    }

    // لازم ترجع 200 دايماً عشان فواتيرك ما تعيدش الإرسال
    return res.status(200).json({ message: 'Webhook processed' });

  } catch (error) {
    console.error('Webhook error:', error.message);
    return res.status(200).json({ message: 'Error, but acknowledged' });
  }
};

module.exports = { handleFawateerakWebhook };
const Order = require('../models/Order');
const { createInvoice } = require('../services/fawateerakService');

/**
 * POST /api/orders/create
 * المستخدم يضغط "اشترِ الآن"
 */
const createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, courseId, courseTitle, amount, currency } = req.body;

    // 1. التحقق من البيانات المطلوبة
    if (!customerName || !customerEmail || !courseId || !courseTitle || !amount) {
      return res.status(400).json({
        success: false,
        message: 'يرجى إدخال جميع البيانات المطلوبة.',
      });
    }

    // 2. إنشاء Order مؤقت في MongoDB عشان نحصل على الـ _id
    const order = await Order.create({
      customerName,
      customerEmail,
      courseId,
      courseTitle,
      amount,
      currency: currency || 'SAR',
      invoiceId: 'pending_' + Date.now(),
      paymentLink: 'pending',
      status: 'pending',
    });

    // 3. إنشاء الفاتورة على فواتيرك
    const { invoiceId, paymentLink } = await createInvoice({
      customerName,
      customerEmail,
      courseTitle,
      amount,
      currency: currency || 'SAR',
      orderId: order._id,
    });

    // 4. تحديث الـ Order بالبيانات الحقيقية
    order.invoiceId = invoiceId;
    order.paymentLink = paymentLink;
    await order.save();

    // 5. رجّع الـ payment link للـ Frontend
    return res.status(201).json({
      success: true,
      paymentLink,
    });

  } catch (error) {
    console.error('Create order error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
    });
  }
};

module.exports = { createOrder };
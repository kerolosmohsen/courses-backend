const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    // بيانات المشتري (بدون account)
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    customerEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    // الكورس اللي اشتراه
    courseId: {
      type: String,
      required: true,
    },
    courseTitle: {
      type: String,
      required: true,
    },

    // بيانات الدفع
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
      default: 'SAR',
    },

    // بيانات فواتيرك
    invoiceId: {
      type: String,
      required: true,
      unique: true,
    },
    paymentLink: {
      type: String,
      required: true,
    },

    // حالة الدفع
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'expired'],
      default: 'pending',
    },

    paidAt: {
      type: Date,
      default: null,
    },

    // بيانات الـ Webhook كاملة للمراجعة
    webhookPayload: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Order', orderSchema);
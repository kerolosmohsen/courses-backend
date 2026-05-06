const axios = require('axios');
const { FAWATEERAK_API_KEY } = require('../config/env');

const fawateerakClient = axios.create({
  baseURL: 'https://app.fawaterk.com/api/v2',
  headers: {
    'Authorization': `Bearer ${FAWATEERAK_API_KEY}`,
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * إنشاء فاتورة جديدة على فواتيرك
 * بناءً على الـ API الحقيقي: POST /createInvoiceLink
 */
const createInvoice = async ({
  customerName,
  customerEmail,
  courseTitle,
  amount,
  currency,
  orderId,
}) => {
  try {
    // فواتيرك بتقسم الاسم لـ first_name و last_name
    const nameParts = customerName.trim().split(' ');
    const firstName = nameParts[0] || customerName;
    const lastName  = nameParts.slice(1).join(' ') || firstName;

    // تحويل العملة للصيغة الصح
    // فواتيرك بتقبل: EGP, SR (مش SAR), USD, AED, KWD, QAR, BHD
    const currencyMap = { SAR: 'SR', EGP: 'EGP', USD: 'USD' };
    const fawaterkCurrency = currencyMap[currency] || currency;

    const payload = {
      cartTotal: amount,
      currency: fawaterkCurrency,
      customer: {
        first_name: firstName,
        last_name:  lastName,
        email:      customerEmail,
      },
      cartItems: [
        {
          name:     courseTitle,
          price:    amount,
          quantity: 1,
        },
      ],
      payLoad: {
        orderId: orderId.toString(), // بنحفظ الـ orderId عشان نعرفه لما الـ Webhook يجي
      },
      sendEmail: true,
      redirectionUrls: {
        successUrl: `${process.env.FRONTEND_URL}/payment-success.html`,
        failUrl:    `${process.env.FRONTEND_URL}/payment-failure.html`,
      },
    };

    const response = await fawateerakClient.post('/createInvoiceLink', payload);

    // الـ response بيكون: { status: 'success', data: { url, invoiceKey, invoiceId } }
    if (response.data?.status !== 'success' || !response.data?.data?.url) {
      console.error('Unexpected Fawaterk response:', response.data);
      throw new Error('Invalid response from Fawaterk');
    }

    return {
      invoiceId:   response.data.data.invoiceId.toString(),
      paymentLink: response.data.data.url,
    };

  } catch (error) {
    console.error(
      'Fawaterk API Error:',
      error.response?.data || error.message
    );
    throw new Error('Failed to create invoice with Fawaterk');
  }
};

module.exports = { createInvoice };
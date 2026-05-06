const nodemailer = require('nodemailer');

// إعداد الـ transporter بتاع Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.ACADEMY_EMAIL,
    pass: process.env.ACADEMY_EMAIL_PASSWORD,
  },
});

/**
 * بعت إيميل للأكاديمية لما يكون في دفعة جديدة ناجحة
 */
const sendPaymentNotification = async ({ customerName, customerEmail, courseTitle, amount, currency, orderId }) => {
  const currencyLabel = currency === 'SAR' ? 'ريال سعودي' : 'جنيه مصري';

  const mailOptions = {
    from: `"نظام الدفع" <${process.env.ACADEMY_EMAIL}>`,
    to: process.env.NOTIFY_EMAIL,
    subject: `✅ دفعة جديدة - ${courseTitle}`,
    html: `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">
        <h2 style="color: #16a34a; margin-bottom: 24px;">✅ تم استلام دفعة جديدة</h2>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #f3f4f6;">
            <td style="padding: 12px 0; color: #6b7280; width: 40%;">اسم المشتري</td>
            <td style="padding: 12px 0; font-weight: bold;">${customerName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f3f4f6;">
            <td style="padding: 12px 0; color: #6b7280;">إيميل المشتري</td>
            <td style="padding: 12px 0; font-weight: bold;">
              <a href="mailto:${customerEmail}">${customerEmail}</a>
            </td>
          </tr>
          <tr style="border-bottom: 1px solid #f3f4f6;">
            <td style="padding: 12px 0; color: #6b7280;">الكورس</td>
            <td style="padding: 12px 0; font-weight: bold;">${courseTitle}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f3f4f6;">
            <td style="padding: 12px 0; color: #6b7280;">المبلغ</td>
            <td style="padding: 12px 0; font-weight: bold; color: #16a34a;">${amount} ${currencyLabel}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: #6b7280;">رقم الطلب</td>
            <td style="padding: 12px 0; font-size: 12px; color: #9ca3af;">${orderId}</td>
          </tr>
        </table>

        <div style="margin-top: 24px; padding: 16px; background: #f0fdf4; border-radius: 8px; border-right: 4px solid #16a34a;">
          <p style="margin: 0; color: #15803d; font-weight: bold;">
            ⚡ يرجى التواصل مع المشتري على إيميله وإرسال رابط الكورس له.
          </p>
        </div>

        <p style="margin-top: 24px; font-size: 12px; color: #9ca3af; text-align: center;">
          تم الإرسال تلقائياً من نظام الدفع
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
  console.log(`📧 Notification email sent for order ${orderId}`);
};

module.exports = { sendPaymentNotification };
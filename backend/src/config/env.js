require('dotenv').config();

// بنتحقق إن كل متغير موجود عند بداية التشغيل
// أفضل من إنك تكتشف في production إن متغير ناقص
const required = [
  'PORT',
  'MONGODB_URI',
  'FAWATEERAK_API_KEY',
  'FAWATEERAK_WEBHOOK_SECRET',
  'JWT_SECRET',
];

required.forEach((key) => {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`);
    process.exit(1);
  }
});

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI,
  FAWATEERAK_API_KEY: process.env.FAWATEERAK_API_KEY,
  FAWATEERAK_WEBHOOK_SECRET: process.env.FAWATEERAK_WEBHOOK_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
  NODE_ENV: process.env.NODE_ENV || 'development',
};
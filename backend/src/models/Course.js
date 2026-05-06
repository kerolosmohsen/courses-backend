const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Course price is required'],
      min: [0, 'Price cannot be negative'],
    },
    currency: {
      type: String,
      default: 'KWD', // العملة الافتراضية لفواتيرك
      enum: ['KWD', 'SAR', 'USD', 'EGP'],
    },
    thumbnail: {
      type: String, // URL الصورة
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    // slug للـ URL مثلاً: /courses/react-beginners
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Course', courseSchema);
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false, // مش بترجع في أي query تلقائياً
    },
    enrolledCourses: [
      {
        course: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Course',
        },
        enrolledAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true, // بيضيف createdAt و updatedAt تلقائياً
  }
);

// قبل الحفظ، شفّر الباسورد لو اتغير
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// method للتحقق من الباسورد وقت الـ login
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// method للتحقق إذا كان المستخدم اشترى كورس معين
userSchema.methods.hasCourse = function (courseId) {
  return this.enrolledCourses.some(
    (item) => item.course.toString() === courseId.toString()
  );
};

module.exports = mongoose.model('User', userSchema);
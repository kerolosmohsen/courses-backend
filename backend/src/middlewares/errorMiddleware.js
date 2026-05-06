const errorMiddleware = (err, req, res, next) => {
  console.error('Error:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'حدث خطأ في الخادم';

  // خطأ MongoDB - Duplicate Key
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'هذا السجل موجود بالفعل',
      field: Object.keys(err.keyPattern)[0],
    });
  }

  // خطأ MongoDB - Validation
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((error) => error.message);
    return res.status(400).json({
      success: false,
      message: 'خطأ في التحقق من البيانات',
      errors: messages,
    });
  }

  // خطأ JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'التوكن غير صحيح',
    });
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorMiddleware;

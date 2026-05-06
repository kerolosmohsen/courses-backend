const Course = require('../models/Course');

// الحصول على جميع الكورسات
exports.getAllCourses = async (req, res) => {
  try {
    const { category, level } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (level) filter.level = level;

    const courses = await Course.find(filter).populate('students');
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// الحصول على كورس معين
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('students');
    if (!course) {
      return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
    }
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// إنشاء كورس
exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ success: true, data: course });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// تحديث كورس
exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) {
      return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
    }
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// حذف كورس
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
    }
    res.status(200).json({ success: true, message: 'تم حذف الكورس بنجاح' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

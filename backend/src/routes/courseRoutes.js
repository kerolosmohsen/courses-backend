const express = require('express');
const router  = express.Router();

// Placeholder — هنضيف endpoints هنا لو احتجنا
router.get('/', (req, res) => {
  res.json({ success: true, message: 'Courses endpoint' });
});

module.exports = router;
/*
  ملف: js/redirect.js
  الوصف (بالعربي): سكريبت مسؤول عن تحويل المستخدم من `index.html` إلى `pages/homepage.html` بعد زمن محدد.
  ملاحظة: هذا ملف منفصل للحفاظ على فصل المنطق (JS) عن العرض (HTML/CSS).
*/

// تحويل بعد 2 ثانية
setTimeout(function() {
  window.location.href = 'pages/homepage.html';
}, 2000);

// تحويل احتياطي عند تحميل الصفحة
window.addEventListener('load', function() {
  setTimeout(function() {
    var path = window.location.pathname || '';
    if (path.endsWith('index.html') || path.endsWith('/') || path === '') {
      window.location.href = 'pages/homepage.html';
    }
  }, 2500);
});

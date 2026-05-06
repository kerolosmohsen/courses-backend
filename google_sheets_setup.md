# ربط النموذج بـ Google Sheets

## الخطوات:

### 1. إنشاء Google Sheet جديد
1. اذهب إلى [Google Sheets](https://sheets.google.com/)
2. أنشئ جدول بيانات جديد
3. قم بتسمية الأعمدة كالتالي:
   - A: `التاريخ والوقت` (Timestamp)
   - B: `الاسم الكامل` (Full Name)
   - C: `رقم الهاتف` (Phone)
   - D: `البريد الإلكتروني` (Email)

### 2. إنشاء Google Apps Script
1. اذهب إلى [Google Apps Script](https://script.google.com/)
2. انقر على "مشروع جديد" (New Project)
3. أنسخ والصق الكود التالي في المحرر:

```javascript
function doPost(e) {
  try {
    // الحصول على البيانات من الطلب
    const params = e.parameter;
    
    // فتح جدول البيانات
    const sheet = SpreadsheetApp.getActiveSheet();
    
    // إضافة صف جديد بالبيانات
    sheet.appendRow([
      params.timestamp || new Date().toLocaleString('ar-EG'),
      params.fullName,
      params.phone,
      params.email
    ]);
    
    // إرجاع رد نجاح
    return ContentService.createTextOutput(JSON.stringify({
      result: "Success",
      message: "تم حفظ البيانات بنجاح"
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      result: "Error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. انقر على "حفظ" (Save) وأعطِ المشروع اسماً، مثل "Ghayah Academy Contact Form"

### 3. نشر الـ Apps Script
1. انقر على "نشر" (Deploy) → "نشر نسخة جديدة" (New Deployment)
2. اختر نوع النشر: "Web app"
3. في خيارات النشر:
   - اختر "نفذ باسم: [بريدك الإلكتروني]" (Execute as: your email)
   - اختر "السماح بالوصول إلى: أي شخص" (Allow access to: Anyone)
4. انقر "نشر" (Deploy)
5. سيعطيك رابط مثل هذا: `https://script.google.com/macros/d/YOUR_SCRIPT_ID/usercontent`

### 4. نسخ الرابط وتحديث الملف
1. انسخ رابط النشر الكامل
2. افتح ملف `contact.html`
3. ابحث عن السطر:
   ```
   const GOOGLE_SHEETS_URL = "https://script.google.com/macros/d/YOUR_SCRIPT_ID/usercontent";
   ```
4. استبدل `YOUR_SCRIPT_ID` برقم المشروع من الرابط الذي نسخته

### ملاحظات مهمة:
- تأكد من أن Google Sheet الخاص بك يحتوي على الأعمدة الصحيحة
- تأكد من أن Apps Script نُشِرت كـ "Web app" و يمكن الوصول إليها من أي شخص
- اختبر النموذج بملء البيانات وتحقق من ظهورها في الجدول

### استكشاف الأخطاء:
إذا لم تظهر البيانات، افتح console في المتصفح (F12) وتحقق من الرسائل:
- جرب الرابط مباشرة في المتصفح (يجب أن تحصل على رسالة خطأ 405 وهذا طبيعي)
- تأكد من صحة رابط Apps Script

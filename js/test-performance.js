/**
 * ملف: test-performance.js
 * اختبار شامل لجميع تحسينات الأداء
 * شغّل هذا الملف في DevTools Console للتحقق من الأداء
 */

console.log('🧪 بدء اختبار تحسينات الأداء...\n');

// 1. فحص وجود جميع ملفات التحسينات
console.log('📋 فحص وجود ملفات التحسينات:');
console.log('✓ performance-optimizations.js:', typeof window.PerformanceOptimizer !== 'undefined' ? '✅ محمل' : '❌ غير محمل');
console.log('✓ memory-optimization.js:', typeof window.MemoryOptimizer !== 'undefined' ? '✅ محمل' : '❌ غير محمل');
console.log('✓ resource-optimization.js:', typeof window.ResourceOptimizer !== 'undefined' ? '✅ محمل' : '❌ غير محمل');

// 2. فحص الأداء الأساسية
console.log('\n⚡ مقاييس الأداء الأساسية:');

if (performance.timing) {
  const navigation = performance.timing;
  const pageLoadTime = navigation.loadEventEnd - navigation.navigationStart;
  const connectTime = navigation.responseEnd - navigation.requestStart;
  const renderTime = navigation.domComplete - navigation.domLoading;

  console.log(`✓ وقت تحميل الصفحة: ${pageLoadTime}ms`);
  console.log(`✓ وقت الاتصال: ${connectTime}ms`);
  console.log(`✓ وقت التصيير: ${renderTime}ms`);
}

// 3. فحص Core Web Vitals
console.log('\n📊 Core Web Vitals:');

if ('PerformanceObserver' in window) {
  try {
    // FCP و LCP
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.log(`✓ ${entry.name}: ${Math.round(entry.startTime)}ms`);
      }
    });

    observer.observe({ entryTypes: ['paint', 'largest-contentful-paint'] });

    // CLS
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      }
      console.log(`✓ Cumulative Layout Shift: ${clsValue.toFixed(3)}`);
    });

    clsObserver.observe({ type: 'layout-shift', buffered: true });
  } catch (e) {
    console.warn('⚠️ لم يتمكن من قياس CWV:', e.message);
  }
}

// 4. فحص استخدام الذاكرة
console.log('\n💾 استخدام الذاكرة:');

if (performance.memory) {
  const used = (performance.memory.usedJSHeapSize / 1048576).toFixed(2);
  const limit = (performance.memory.jsHeapSizeLimit / 1048576).toFixed(2);
  const percentage = ((performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit) * 100).toFixed(2);

  console.log(`✓ الذاكرة المستخدمة: ${used} MB / ${limit} MB (${percentage}%)`);
  
  if (percentage > 80) {
    console.warn('⚠️ تحذير: استخدام الذاكرة مرتفع جداً!');
  } else if (percentage > 60) {
    console.warn('⚠️ استخدام الذاكرة مرتفع.');
  } else {
    console.log('✅ استخدام الذاكرة طبيعي.');
  }
} else {
  console.warn('⚠️ performance.memory غير متاح (فقط في Chrome/Edge)');
}

// 5. فحص الصور المُحسّنة
console.log('\n🖼️ فحص الصور:');

const images = document.querySelectorAll('img');
let lazyImages = 0;
let asyncImages = 0;

images.forEach(img => {
  if (img.getAttribute('loading') === 'lazy') lazyImages++;
  if (img.getAttribute('decoding') === 'async') asyncImages++;
});

console.log(`✓ إجمالي الصور: ${images.length}`);
console.log(`✓ الصور مع lazy loading: ${lazyImages}`);
console.log(`✓ الصور مع async decoding: ${asyncImages}`);

// 6. فحص الخطوط
console.log('\n🔤 فحص الخطوط:');

const fontLinks = document.querySelectorAll('link[href*="fonts"]');
console.log(`✓ عدد روابط الخطوط: ${fontLinks.length}`);

fontLinks.forEach((link, index) => {
  const hasPreconnect = link.rel.includes('preconnect');
  const hasPreload = link.rel.includes('preload');
  console.log(`  ${index + 1}. ${hasPreconnect ? '✓ preconnect' : ''} ${hasPreload ? '✓ preload' : ''}`);
});

// 7. فحص Event Listeners
console.log('\n🎯 فحص Event Listeners المراقبة:');

if (typeof window.MemoryOptimizer !== 'undefined') {
  console.log(`✓ عدد Event Listeners المراقبة: ${window.MemoryOptimizer.eventListeners.size}`);
  console.log(`✓ عدد Timeouts المراقبة: ${window.MemoryOptimizer.timeouts.size}`);
  console.log(`✓ عدد Intervals المراقبة: ${window.MemoryOptimizer.intervals.size}`);
}

// 8. فحص Service Worker
console.log('\n🔄 فحص Service Worker:');

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    if (registrations.length > 0) {
      console.log(`✓ Service Worker مسجّل: ${registrations.length}`);
    } else {
      console.log('⚠️ لم يتم تسجيل Service Worker بعد.');
    }
  });
} else {
  console.log('⚠️ Service Worker غير مدعوم في هذا المتصفح.');
}

// 9. فحص النصوص البرمجية
console.log('\n📜 فحص النصوص البرمجية:');

const scripts = document.querySelectorAll('script[src]');
let asyncScripts = 0;
let deferScripts = 0;

scripts.forEach(script => {
  if (script.hasAttribute('async')) asyncScripts++;
  if (script.hasAttribute('defer')) deferScripts++;
});

console.log(`✓ إجمالي النصوص البرمجية: ${scripts.length}`);
console.log(`✓ النصوص غير المتزامنة: ${asyncScripts}`);
console.log(`✓ النصوص المؤجلة: ${deferScripts}`);

// 10. فحص CSS Performance
console.log('\n🎨 فحص CSS:');

const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
console.log(`✓ عدد ملفات CSS: ${stylesheets.length}`);

stylesheets.forEach((link, index) => {
  console.log(`  ${index + 1}. ${link.href.split('/').pop()}`);
});

// 11. اختبار الأداء الفعلية
console.log('\n⏱️ اختبار الأداء العملي:');

const testStart = performance.now();

// اختبار 1: DOM Queries
let sum = 0;
for (let i = 0; i < 1000; i++) {
  document.querySelector('body');
  sum += i;
}
const queryTime = performance.now() - testStart;

console.log(`✓ وقت 1000 DOM Query: ${queryTime.toFixed(2)}ms`);
console.log(`  ${queryTime < 10 ? '✅ ممتاز' : queryTime < 50 ? '⚠️ جيد' : '❌ بطيء'}`);

// 12. ملخص النتائج
console.log('\n' + '='.repeat(50));
console.log('✅ اكتمل فحص الأداء!');
console.log('='.repeat(50));

console.log('\n💡 نصائح إضافية:');
console.log('1. استخدم Chrome Lighthouse للتقييم الشامل');
console.log('2. راقب Core Web Vitals في Search Console');
console.log('3. استخدم WebPageTest.org لاختبار أعمق');
console.log('4. راقب الأداء على اتصالات بطيئة (3G)');
console.log('5. اختبر على أجهزة محمولة حقيقية');

// 13. تصدير دالة لقياس الأداء المستمر
window.monitorPerformance = function() {
  console.log('📊 مراقبة الأداء المستمرة...');
  
  setInterval(() => {
    if (performance.memory) {
      const percentage = ((performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit) * 100).toFixed(2);
      console.log(`💾 الذاكرة: ${percentage}% المستخدمة`);
    }
  }, 5000);
};

console.log('\n🔍 لمراقبة الأداء المستمرة، اكتب: monitorPerformance()');

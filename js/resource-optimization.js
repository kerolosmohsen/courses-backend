/**
 * ملف: تحسينات تحميل الموارد الخارجية والـ CDN
 * تحسين سرعة تحميل الخطوط والصور الخارجية
 */

(function() {
  'use strict';

  const ResourceOptimizer = {
    /**
     * تحسين تحميل Google Fonts
     * استخدام font-display: swap لتحسين LCP
     */
    optimizeGoogleFonts() {
      // إزالة الخط الخارجي القديم إن وُجد
      const oldFontLink = document.querySelector('link[href*="fonts.googleapis.com"]');
      if (oldFontLink) {
        oldFontLink.remove();
      }

      // إضافة خط محسّن مع swap
      const fontLink = document.createElement('link');
      fontLink.rel = 'preconnect';
      fontLink.href = 'https://fonts.googleapis.com';
      document.head.appendChild(fontLink);

      const fontDisplay = document.createElement('link');
      fontDisplay.rel = 'preload';
      fontDisplay.as = 'style';
      fontDisplay.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700;900&display=swap';
      fontDisplay.onload = function() {
        this.onload = null;
        this.rel = 'stylesheet';
      };
      fontDisplay.onerror = function() {
        this.rel = 'stylesheet';
      };
      document.head.appendChild(fontDisplay);

      // إضافة DNS prefetch للخطوط
      const dnsPrefetch = document.createElement('link');
      dnsPrefetch.rel = 'dns-prefetch';
      dnsPrefetch.href = 'https://fonts.gstatic.com';
      document.head.appendChild(dnsPrefetch);

      console.log('✓ تم تحسين تحميل Google Fonts');
    },

    /**
     * تحسين تحميل الصور من خوادم خارجية
     */
    optimizeExternalImages() {
      const images = document.querySelectorAll('img[src*="http"]');
      let optimizedCount = 0;

      images.forEach(img => {
        // تحديد النوع بناءً على المصدر
        if (img.src.includes('unsplash.com') || img.src.includes('pexels.com')) {
          // تحسين الصور الخارجية
          if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
            optimizedCount++;
          }

          if (!img.hasAttribute('decoding')) {
            img.setAttribute('decoding', 'async');
            optimizedCount++;
          }

          // إضافة srcset للصور المتجاوبة
          if (!img.hasAttribute('srcset')) {
            const url = new URL(img.src);
            
            // للصور الصغيرة (أسفل الصفحة)
            if (!img.src.includes('unsplash')) {
              img.srcset = `
                ${img.src}?w=400 400w,
                ${img.src}?w=600 600w,
                ${img.src}?w=800 800w
              `;
              img.sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw';
            }
          }
        }
      });

      console.log(`✓ تم تحسين ${optimizedCount} من الصور الخارجية`);
    },

    /**
     * استخدام WebP مع fallback
     */
    enableWebP() {
      // فحص دعم WebP
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const supportsWebP = canvas.toDataURL('image/webp').includes('image/webp');

      if (supportsWebP) {
        document.documentElement.classList.add('webp');
        console.log('✓ تم تفعيل دعم WebP');
      } else {
        document.documentElement.classList.add('no-webp');
      }

      return supportsWebP;
    },

    /**
     * تحسين تحميل الملفات الثقيلة
     */
    optimizeAssets() {
      // إضافة preconnect للخوادم المهمة
      const importantServers = [
        'https://static.rocket.new',
        'https://fonts.gstatic.com',
        'https://cdn.jsdelivr.net'
      ];

      importantServers.forEach(server => {
        if (!document.querySelector(`link[href="${server}"]`)) {
          const preconnect = document.createElement('link');
          preconnect.rel = 'preconnect';
          preconnect.href = server;
          preconnect.crossOrigin = 'anonymous';
          document.head.appendChild(preconnect);
        }
      });

      console.log('✓ تم إضافة preconnect للخوادم المهمة');
    },

    /**
     * تأخير تحميل البرامج النصية غير الضرورية
     */
    deferNonCriticalScripts() {
      // تأخير تحميل البرامج النصية التي لا تحتاج إلى تحميل فوري
      const allScripts = document.querySelectorAll('script[src]');
      
      allScripts.forEach(script => {
        // لا تؤثر على البرامج النصية الحرجة
        if (!script.src.includes('performance') && 
            !script.src.includes('rocket') &&
            !script.hasAttribute('async') &&
            !script.hasAttribute('defer')) {
          
          // تحويل إلى async للبرامج النصية غير الحرجة
          script.setAttribute('async', '');
        }
      });

      console.log('✓ تم تأخير تحميل البرامج النصية غير الحرجة');
    },

    /**
     * إضافة Service Worker لتحسين الأداء المتقدمة
     */
    registerServiceWorker() {
      if ('serviceWorker' in navigator) {
        // إنشء Service Worker بسيط
        const swCode = `
          // Simple cache strategy
          const CACHE_NAME = 'elitelite-cache-v1';
          const URLS_TO_CACHE = [
            '/',
            '/index.html',
            '/css/main.css',
            '/js/performance-optimizations.js'
          ];

          self.addEventListener('install', (event) => {
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => {
                return cache.addAll(URLS_TO_CACHE);
              })
            );
          });

          self.addEventListener('fetch', (event) => {
            if (event.request.method !== 'GET') return;
            
            event.respondWith(
              caches.match(event.request).then((response) => {
                if (response) {
                  return response;
                }
                
                return fetch(event.request).then((response) => {
                  if (!response || response.status !== 200) {
                    return response;
                  }
                  
                  const responseToCache = response.clone();
                  caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, responseToCache);
                  });
                  
                  return response;
                });
              })
            );
          });
        `;

        // إنشء Blob من كود Service Worker
        const blob = new Blob([swCode], { type: 'application/javascript' });
        const swUrl = URL.createObjectURL(blob);

        navigator.serviceWorker.register(swUrl)
          .then(() => {
            console.log('✓ تم تسجيل Service Worker بنجاح');
          })
          .catch(() => {
            console.log('⚠️ فشل تسجيل Service Worker (قد لا يكون متاحاً في البيئة المحلية)');
          });
      }
    },

    /**
     * استخدام LocalStorage لتخزين البيانات المتكررة
     */
    setupCaching() {
      const CacheManager = {
        set(key, value, ttl = 3600000) { // 1 ساعة افتراضياً
          const data = {
            value: value,
            timestamp: Date.now(),
            ttl: ttl
          };
          try {
            localStorage.setItem(key, JSON.stringify(data));
          } catch (e) {
            console.warn('⚠️ فشل حفظ البيانات في LocalStorage:', e);
          }
        },

        get(key) {
          try {
            const data = JSON.parse(localStorage.getItem(key));
            if (!data) return null;

            if (Date.now() - data.timestamp > data.ttl) {
              localStorage.removeItem(key);
              return null;
            }

            return data.value;
          } catch (e) {
            return null;
          }
        },

        remove(key) {
          try {
            localStorage.removeItem(key);
          } catch (e) {
            console.warn('⚠️ فشل حذف البيانات من LocalStorage:', e);
          }
        }
      };

      window.CacheManager = CacheManager;
      console.log('✓ تم تفعيل مدير التخزين المؤقت');
    },

    /**
     * تشغيل جميع التحسينات
     */
    init() {
      console.log('🚀 جاري بدء تحسينات الموارد الخارجية...');
      
      this.optimizeGoogleFonts();
      this.optimizeExternalImages();
      this.enableWebP();
      this.optimizeAssets();
      this.deferNonCriticalScripts();
      this.setupCaching();
      this.registerServiceWorker();

      console.log('✅ اكتملت تحسينات الموارد الخارجية');
    }
  };

  // تشغيل التحسينات عند تحميل الصفحة
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      ResourceOptimizer.init();
    });
  } else {
    ResourceOptimizer.init();
  }

  window.ResourceOptimizer = ResourceOptimizer;
})();

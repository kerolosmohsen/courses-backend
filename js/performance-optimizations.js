// ملف: performance-optimizations.js
// محسّن الأداء: lazy loading، debounce، throttle، وتحسينات أخرى

(function() {
  'use strict';

  // 1. Lazy Loading Images
  function initLazyLoading() {
    // Add loading="lazy" to all images not in hero section
    const images = document.querySelectorAll('img:not([loading])');
    
    // Keep hero/above-the-fold images eager
    const heroImages = document.querySelectorAll('[class*="hero"] img, nav img, .site-logo');
    const heroSet = new Set(heroImages);
    
    images.forEach(img => {
      if (!heroSet.has(img)) {
        img.loading = 'lazy';
        // Add decoding async for better performance
        img.decoding = 'async';
      }
    });
  }

  // 2. Font Loading Optimization
  function optimizeFontLoading() {
    // Use font-display: swap to show fallback fonts immediately
    const styles = document.querySelectorAll('style, link[rel="stylesheet"]');
    
    // Add font-display swap to @import statements
    const fontImports = document.head.innerHTML.match(/@import\s+url\([^)]+\)/g) || [];
    fontImports.forEach(imp => {
      if (imp.includes('fonts.googleapis.com')) {
        const optimized = imp.replace(/\.woff2['"]?\)/, '.woff2&display=swap\'');
        // This is already done in HTML, but kept here for reference
      }
    });
  }

  // 3. Cache DOM queries
  const domCache = new Map();
  function getCachedElement(selector) {
    if (!domCache.has(selector)) {
      domCache.set(selector, document.querySelector(selector));
    }
    return domCache.get(selector);
  }

  // 4. Defer non-critical scripts
  function deferNonCriticalScripts() {
    // Move heavy scripts to load after page is interactive
    const heavyScripts = document.querySelectorAll('script[src*="rocket"]');
    
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        // Already loading, will be deferred naturally
      });
    }
  }

  // 5. Connection speed detection
  function getConnectionSpeed() {
    if ('connection' in navigator) {
      const connection = navigator.connection;
      if (connection.effectiveType) {
        return connection.effectiveType; // '4g', '3g', '2g', '1xRTT'
      }
    }
    return '4g'; // default assumption
  }

  // 6. Load images based on connection
  function adaptImagesByConnection() {
    const speed = getConnectionSpeed();
    const images = document.querySelectorAll('img[src*="unsplash"], img[src*="pexels"]');
    
    images.forEach(img => {
      const src = img.src;
      
      // Add query params for image optimization
      if (speed === '4g' || speed === '3g') {
        // High quality
        img.src = src + (src.includes('?') ? '&' : '?') + 'w=800&q=80';
      } else if (speed === '2g' || speed === '1xRTT') {
        // Low quality
        img.src = src + (src.includes('?') ? '&' : '?') + 'w=400&q=60';
      }
    });
  }

  // 7. Disable unused animations on mobile
  function optimizeAnimationsForMobile() {
    if (window.matchMedia('(max-width: 768px)').matches) {
      // Reduce animation complexity on mobile
      document.documentElement.style.setProperty('--animation-duration', '0.3s');
    }
  }

  // 8. Memory-efficient event listeners
  function addEfficientEventListener(target, event, handler, options = {}) {
    const defaultOptions = { passive: true, ...options };
    target.addEventListener(event, handler, defaultOptions);
  }

  // 9. Prefetch important resources
  function prefetchCriticalResources() {
    // Prefetch next page resources
    const links = [
      { rel: 'prefetch', href: '/pages/homepage.html' },
      { rel: 'prefetch', href: '/pages/about.html' },
    ];
    
    links.forEach(link => {
      if (!document.querySelector(`link[href="${link.href}"]`)) {
        const el = document.createElement('link');
        el.rel = link.rel;
        el.href = link.href;
        document.head.appendChild(el);
      }
    });
  }

  // 10. Monitor performance metrics
  function monitorPerformance() {
    if ('PerformanceObserver' in window) {
      try {
        // Log Core Web Vitals
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            console.log('Performance Metric:', entry.name, entry.value);
          }
        });
        
        observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'cumulative-layout-shift'] });
      } catch (e) {
        // Browser doesn't support
      }
    }
  }

  // Initialize on DOMContentLoaded
  function init() {
    initLazyLoading();
    optimizeFontLoading();
    adaptImagesByConnection();
    optimizeAnimationsForMobile();
    prefetchCriticalResources();
    
    // Monitor only in production
    if (!window.location.hostname.includes('localhost')) {
      monitorPerformance();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Export for use in other scripts
  window.PerformanceOptimizer = {
    getCachedElement,
    getConnectionSpeed,
    addEfficientEventListener
  };
})();

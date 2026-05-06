/*
  ملف: homepage.js
  الغرض: سلوكيات صفحة الهوم بيج (مثل: شاشة الهيدر المتحرك، العدادات، النموذج)
  ملاحظة: هذا الكود نُقل من وسم <script> داخل `pages/homepage.html`
*/

// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileMenu) mobileMenu.classList.toggle("hidden");
}

// Counter Animation - with check to prevent double animation
function animateCounters(counters = null) {
  if (!counters) counters = document.querySelectorAll("[data-count]");
  
  counters.forEach((counter) => {
    // Skip if already animated
    if (counter.dataset.animated === "true") return;
    
    const target = parseInt(counter.getAttribute("data-count")) || 0;
    const duration = 1500; // Reduced from 2000 for better perf
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
        counter.dataset.animated = "true";
      }
    };

    updateCounter();
  });
}

// Newsletter Form Handler
function handleNewsletterSubmit(event) {
  event.preventDefault();
  const email = event.target.querySelector('input[type="email"]')?.value || '';

  // محاكاة إرسال النموذج
  alert("شكراً لك! تم تسجيل اشتراكك بنجاح في النشرة الإخبارية.");
  event.target.reset();
}

// Intersection Observer for Animations
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-slide-up");

      // Trigger counter animation when metrics section is visible
      if (entry.target.querySelector && entry.target.querySelector("[data-count]")) {
        animateCounters();
      }
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".card, .section-padding > div");
  animatedElements.forEach((el) => observer.observe(el));
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Navbar background on scroll (تصرف افتراضي محفوظ)
window.addEventListener("scroll", () => {
  const navbar = document.querySelector("nav");
  if (!navbar) return;
  // في النسخة الأصلية كان هناك تبديل لأصناف الخلفية — نترك علامة منطقية بسيطة
  if (window.scrollY > 100) {
    navbar.classList.add("bg-transparent");
  } else {
    navbar.classList.add("bg-transparent");
  }
});
 
  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  menuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden'); // يفتح أو يقفل القائمة
  });
 

  let span = document.querySelector(".up");
  window.onscroll =function(){
    if(this .scrollY>=1000){
      span.classList.add("show")
    }
    else{
      span.classList.remove("show")
    }
  };
  span.onclick=function(){
    window.scrollTo({
      top:0,
      behavior:"smooth",
    });
  };



 
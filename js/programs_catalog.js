/*
  ملف: programs_catalog.js
  الغرض: سلوكيات صفحة كتالوج البرامج (بحث، تصفية، ترتيب، ونوافذ التفاصيل)
  ملاحظة: تم نقل هذا الكود من وسم <script> داخل `pages/programs_catalog.html`
*/

// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.toggle("hidden");
}

// Search Functionality - with debounce for better performance
let searchTimeout;
function handleSearch(query) {
  clearTimeout(searchTimeout);
  
  searchTimeout = setTimeout(() => {
    const cards = document.querySelectorAll("#programsGrid > div");
    const lowerQuery = query.toLowerCase().trim();

    cards.forEach((card) => {
      const title = card.querySelector("h3")?.textContent?.toLowerCase() || '';
      const description = card.querySelector("p")?.textContent?.toLowerCase() || '';

      if (!lowerQuery || title.includes(lowerQuery) || description.includes(lowerQuery)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

    updateResultsCount();
  }, 300); // Debounce search by 300ms
}

// Filter Functionality
function applyFilters() {
  const cards = document.querySelectorAll("#programsGrid > div");
  const selectedCategories = Array.from(
    document.querySelectorAll('input[id^="cat-"]:checked')
  ).map((cb) => cb.value);

  cards.forEach((card) => {
    const category = card.dataset.category;

    const categoryMatch =
      selectedCategories.length === 0 || selectedCategories.includes(category);

    if (categoryMatch) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

  updateResultsCount();
}

// Reset Filters
function resetFilters() {
  // clear category checkboxes
  document.querySelectorAll('input[id^="cat-"]').forEach((cb) => (cb.checked = false));
  document.querySelectorAll("#programsGrid > div").forEach((card) => (card.style.display = "block"));
  const searchEl = document.getElementById("searchInput");
  if (searchEl) searchEl.value = "";
  updateResultsCount();
}

// Update Results Count
function updateResultsCount() {
  const visibleCards = document.querySelectorAll(
    '#programsGrid > div[style="display: block;"], #programsGrid > div:not([style*="display"])'
  ).length;
  const el = document.getElementById("resultsCount");
  if (el) el.textContent = visibleCards;
}

// Sort Programs
function sortPrograms(sortBy) {
  const grid = document.getElementById("programsGrid");
  if (!grid) return;
  const cards = Array.from(grid.children);

  cards.sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return (
          parseInt(
            b.querySelector(".flex.items-center.gap-2 span:last-child").textContent
          ) -
          parseInt(
            a.querySelector(".flex.items-center.gap-2 span:last-child").textContent
          )
        );
      case "rating":
        return (
          parseFloat(b.querySelector(".font-semibold").textContent) -
          parseFloat(a.querySelector(".font-semibold").textContent)
        );
      case "newest":
        // Keep original order for newest (no-op specific comparator)
        return 0;
      default:
        return 0;
    }
  });

  cards.forEach((card) => grid.appendChild(card));
}

// Toggle Comparison Mode
function toggleComparisonMode() {
  alert("وضع المقارنة قيد التطوير. سيتم إضافة هذه الميزة قريباً!");
}

// Load More Programs
function loadMorePrograms() {
  alert("تحميل المزيد من البرامج... هذه الميزة قيد التطوير.");
}

// Open Program Modal
function openProgramModal(programId) {
  const modal = document.getElementById("programModal");
  if (modal) modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

// Close Program Modal
function closeProgramModal() {
  const modal = document.getElementById("programModal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Navbar background on scroll - with throttle for better performance
let lastScrollTime = 0;
window.addEventListener("scroll", () => {
  const now = Date.now();
  if (now - lastScrollTime < 100) return; // Throttle: only run every 100ms
  lastScrollTime = now;
  
  const navbar = document.querySelector("nav");
  if (!navbar) return;
  
  if (window.scrollY > 100) {
    navbar.classList.add("bg-white/10");
  } else {
    navbar.classList.remove("bg-white/10");
  }
}, { passive: true });

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-fade-up");
    }
  });
}, observerOptions);

// Observe elements for animation and initialize counters
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".card, .learning-path-node");
  animatedElements.forEach((el) => observer.observe(el));

  // Initialize results count
  updateResultsCount();
});

// Close modal on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProgramModal();
  }
});

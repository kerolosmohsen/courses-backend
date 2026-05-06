// ملف الجافاسكربت الخاص بصفحة "من نحن"
// يحتوي على بيانات أعضاء الفريق، وظائف فتح/إغلاق المودال،
// ومشغلات التمرير والأنيميشن.
// التعليقات التالية تشرح كل قسم بالعربي كما طُلب.

// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.toggle("hidden");
}

// Team Member Modal Data
const teamMembers = {
  1: {
    name: "د. خالد العمري",
    title: "المؤسس والرئيس التنفيذي",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&h=600&auto=format&fit=crop",
    bio: "حاصل على دكتوراه في علوم الحاسب من جامعة ستانفورد، مع خبرة تزيد عن 15 عاماً في مجال التعليم والتقنية. عمل سابقاً كمدير تنفيذي للتكنولوجيا في شركات عالمية رائدة قبل تأسيس أكاديمية إيدو إيليت.",
    achievements: [
      "قاد تطوير أكثر من 200 برنامج تدريبي متخصص",
      "حاصل على جائزة أفضل مبتكر في التعليم الرقمي 2023",
      "نشر 15 بحثاً علمياً في مجال التعليم الإلكتروني",
      "مستشار لدى عدة منظمات دولية في مجال التعليم",
    ],
    expertise: [
      "الذكاء الاصطناعي",
      "التعليم الرقمي",
      "إدارة الأعمال",
      "الابتكار التقني",
    ],
  },
  2: {
    name: "سارة المنصوري",
    title: "مديرة العمليات",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&h=600&auto=format&fit=crop",
    bio: "حاصلة على ماجستير في إدارة الأعمال من كلية لندن للأعمال، مع خبرة 12 عاماً في إدارة المشاريع التعليمية الكبرى. متخصصة في تحسين العمليات وضمان الجودة في المؤسسات التعليمية.",
    achievements: [
      "نجحت في تحسين كفاءة العمليات بنسبة 40%",
      "قادت فريقاً من 50+ موظفاً في مشاريع متعددة",
      "حاصلة على شهادة PMP وSix Sigma Black Belt",
      "طورت نظام إدارة الجودة الحائز على ISO 9001",
    ],
    expertise: [
      "إدارة المشاريع",
      "ضمان الجودة",
      "تحسين العمليات",
      "القيادة الإدارية",
    ],
  },
  3: {
    name: "أحمد السالم",
    title: "مدير التطوير الأكاديمي",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&h=600&auto=format&fit=crop",
    bio: "حاصل على دكتوراه في التربية وتصميم المناهج من جامعة أكسفورد، مع خبرة 10 أعوام في تطوير البرامج التعليمية المبتكرة. متخصص في تصميم تجارب التعلم التفاعلية والفعالة.",
    achievements: [
      "صمم أكثر من 150 برنامجاً تدريبياً معتمداً",
      "حاصل على جائزة التميز في تصميم المناهج 2022",
      "مؤلف كتابين في مجال التعليم الحديث",
      "محاضر دولي في مؤتمرات التعليم والتطوير",
    ],
    expertise: [
      "تصميم المناهج",
      "التعليم التفاعلي",
      "تقييم الأداء",
      "البحث التربوي",
    ],
  },
  4: {
    name: "نورة الحربي",
    title: "مديرة التسويق والعلاقات",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&h=600&auto=format&fit=crop",
    bio: "حاصلة على ماجستير في التسويق الرقمي من جامعة كولومبيا، مع خبرة 8 أعوام في التسويق الرقمي وإدارة العلامات التجارية. متخصصة في بناء استراتيجيات التسويق المبتكرة للمؤسسات التعليمية.",
    achievements: [
      "زادت الوعي بالعلامة التجارية بنسبة 200%",
      "أطلقت 30+ حملة تسويقية ناجحة",
      "بنت شراكات استراتيجية مع 50+ مؤسسة",
      "حاصلة على جائزة أفضل استراتيجية تسويق رقمي 2024",
    ],
    expertise: [
      "التسويق الرقمي",
      "إدارة العلامات التجارية",
      "التواصل الاجتماعي",
      "الشراكات الاستراتيجية",
    ],
  },
};

// Open Team Modal
function openTeamModal(memberId) {
  const modal = document.getElementById("teamModal");
  const modalContent = document.getElementById("modalContent");
  const member = teamMembers[memberId];

  modalContent.innerHTML = `
                <img src="${member.image}" 
                     alt="${member.name} - ${member.title}" 
                     class="w-full h-64 object-cover rounded-t-xl"
                     onerror="this.src='https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'; this.onerror=null;">
                <div class="p-8">
                    <h3 class="text-3xl font-bold mb-2 text-primary-800">${
                      member.name
                    }</h3>
                    <p class="text-accent-600 font-semibold text-lg mb-6">${
                      member.title
                    }</p>
                    
                    <div class="mb-6">
                        <h4 class="text-xl font-bold mb-3 text-text-primary">نبذة عنه</h4>
                        <p class="text-text-secondary leading-relaxed">${
                          member.bio
                        }</p>
                    </div>
                    
                    <div class="mb-6">
                        <h4 class="text-xl font-bold mb-3 text-text-primary">الإنجازات الرئيسية</h4>
                        <ul class="space-y-2">
                            ${member.achievements
                              .map(
                                (achievement) => `
                                <li class="flex items-start space-x-3 rtl:space-x-reverse">
                                    <svg class="w-5 h-5 text-success-500 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                                    </svg>
                                    <span class="text-text-secondary">${achievement}</span>
                                </li>
                            `
                              )
                              .join("")}
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="text-xl font-bold mb-3 text-text-primary">مجالات الخبرة</h4>
                        <div class="flex flex-wrap gap-2">
                            ${member.expertise
                              .map(
                                (skill) => `
                                <span class="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-semibold">${skill}</span>
                            `
                              )
                              .join("")}
                        </div>
                    </div>
                </div>
            `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close Team Modal
function closeTeamModal() {
  const modal = document.getElementById("teamModal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close modal on outside click
document
  .getElementById("teamModal")
  .addEventListener("click", function (e) {
    if (e.target === this) {
      closeTeamModal();
    }
  });

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = "running";
    }
  });
}, observerOptions);

// Observe animated elements
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    '[class*="animate-"]'
  );
  animatedElements.forEach((el) => {
    el.style.animationPlayState = "paused";
    observer.observe(el);
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background on scroll (kept transparent)
window.addEventListener("scroll", () => {
  const navbar = document.querySelector("nav");
  if (window.scrollY > 100) {
    navbar.classList.add("bg-transparent");
    navbar.classList.remove("bg-transparent");
  } else {
    navbar.classList.add("bg-transparent");
    navbar.classList.remove("bg-transparent");
  }
});
function toggleMobileSections() {
  const el = document.getElementById("mobileSections");
  if (!el) return;
  el.classList.toggle("hidden");
}

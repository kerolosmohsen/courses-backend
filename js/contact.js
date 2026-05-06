// ملف الجافاسكربت الخاص بصفحة "تواصل معنا"
// يحتوي على وظائف معالجة النموذج متعدد الخطوات، الحجز، الدردشة
// والعمليات التفاعلية الأخرى.

// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.toggle("hidden");
}

// Contact Method Selection
function selectContactMethod(method) {
  // Remove active class from all methods
  document.querySelectorAll(".contact-method").forEach((el) => {
    el.classList.remove("active");
  });

  // Add active class to selected method
  const selectedMethod = document.querySelector(
    `[data-method="${method}"]`
  );
  if (selectedMethod) {
    selectedMethod.classList.add("active");
  }

  // Hide all sections safely
  const sections = [
    document.getElementById("contactFormSection"),
    document.getElementById("consultationSection"),
    document.getElementById("phoneSection")
  ];
  sections.forEach(sec => {
    if (sec) sec.style.display = "none";
  });

  // Show selected section using requestAnimationFrame
  if (method === "form") {
    const section = document.getElementById("contactFormSection");
    if (section) {
      section.style.display = "block";
      requestAnimationFrame(() => section.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  } else if (method === "consultation") {
    const section = document.getElementById("consultationSection");
    if (section) {
      section.style.display = "block";
      requestAnimationFrame(() => section.scrollIntoView({ behavior: "smooth", block: "start" }));
      initializeCalendar();
    }
  } else if (method === "phone") {
    const section = document.getElementById("phoneSection");
    if (section) {
      section.style.display = "block";
      requestAnimationFrame(() => section.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }
}

// Multi-Step Form Navigation
let currentStep = 1;

function nextStep(step) {
  const currentStepElement = document.querySelector(
    `.form-step[data-step="${step}"]`
  );
  const inputs = currentStepElement.querySelectorAll(
    "input[required], select[required]"
  );
  let isValid = true;

  inputs.forEach((input) => {
    if (!input.value) {
      isValid = false;
      input.classList.add("input-error");
    } else {
      input.classList.remove("input-error");
    }
  });

  if (!isValid) {
    alert("الرجاء ملء جميع الحقول المطلوبة");
    return;
  }

  currentStepElement.classList.remove("active");
  const nextStepElement = document.querySelector(
    `.form-step[data-step="${step + 1}"]`
  );
  nextStepElement.classList.add("active");

  // Update progress indicators
  document
    .querySelector(`.progress-step[data-step="${step}"]`)
    .classList.add("completed");
  document
    .querySelector(`.progress-step[data-step="${step + 1}"]`)
    .classList.add("active");

  currentStep = step + 1;

  // If moving to confirmation step, populate details
  if (step + 1 === 3) {
    populateConfirmation();
  }
}

function prevStep(step) {
  document
    .querySelector(`.form-step[data-step="${step}"]`)
    .classList.remove("active");
  document
    .querySelector(`.form-step[data-step="${step - 1}"]`)
    .classList.add("active");

  // Update progress indicators
  document
    .querySelector(`.progress-step[data-step="${step}"]`)
    .classList.remove("active");
  document
    .querySelector(`.progress-step[data-step="${step - 1}"]`)
    .classList.remove("completed");

  currentStep = step - 1;
}

function populateConfirmation() {
  const form = document.getElementById("contactForm");
  const formData = new FormData(form);
  const confirmationDetails = document.getElementById(
    "confirmationDetails"
  );

  const details = [
    { label: "الاسم الكامل", value: formData.get("fullName") },
    { label: "البريد الإلكتروني", value: formData.get("email") },
    { label: "رقم الهاتف", value: formData.get("phone") },
    { label: "المدينة", value: formData.get("city") || "غير محدد" },
    { label: "البرنامج", value: formData.get("program") },
    {
      label: "مستوى الخبرة",
      value: formData.get("experience") || "غير محدد",
    },
    {
      label: "الرسالة",
      value: formData.get("message") || "لا توجد رسالة",
    },
  ];

  confirmationDetails.innerHTML = details
    .map(
      (detail) => `
            <div class="flex justify-between">
                <span class="font-semibold">${detail.label}:</span>
                <span class="text-text-secondary">${detail.value}</span>
            </div>
        `
    )
    .join("");
}

function handleFormSubmit(event) {
  event.preventDefault();

  // Simulate form submission
  alert("شكراً لك! تم إرسال طلبك بنجاح. سنتواصل معك خلال 24 ساعة.");

  // Reset form
  document.getElementById("contactForm").reset();
  document
    .querySelectorAll(".form-step")
    .forEach((step) => step.classList.remove("active"));
  document
    .querySelector('.form-step[data-step="1"]')
    .classList.add("active");
  document.querySelectorAll(".progress-step").forEach((step) => {
    step.classList.remove("active", "completed");
  });
  document
    .querySelector('.progress-step[data-step="1"]')
    .classList.add("active");
  currentStep = 1;
}

// Calendar Initialization
function initializeCalendar() {
  const calendarDays = document.getElementById("calendarDays");
  const today = new Date();
  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();
  const firstDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
  ).getDay();

  let daysHTML = "";

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    daysHTML += "<div></div>";
  }

  // Calendar days
  for (let day = 1; day <= daysInMonth; day++) {
    const isPast = day < today.getDate();
    const isToday = day === today.getDate();
    const classes = isPast
      ? "text-text-tertiary cursor-not-allowed"
      : isToday
      ? "bg-primary-600 text-white font-bold cursor-pointer"
      : "hover:bg-primary-50 cursor-pointer";

    daysHTML += `
              <div class="aspect-square flex items-center justify-center rounded-lg ${classes}" 
                   ${!isPast ? `onclick="selectDate(${day})"` : ""}>
                  ${day}
              </div>
          `;
  }

  calendarDays.innerHTML = daysHTML;
  generateTimeSlots();
}

function selectDate(day) {
  // Remove previous selection
  document.querySelectorAll("#calendarDays > div").forEach((el) => {
    el.classList.remove("bg-primary-600", "text-white");
  });

  // Add selection to clicked day
  event.target.classList.add("bg-primary-600", "text-white");

  // Regenerate time slots
  generateTimeSlots();
}

function generateTimeSlots() {
  const timeSlots = document.getElementById("timeSlots");
  const slots = [
    "9:00 صباحاً",
    "10:00 صباحاً",
    "11:00 صباحاً",
    "1:00 مساءً",
    "2:00 مساءً",
    "3:00 مساءً",
    "4:00 مساءً",
  ];

  timeSlots.innerHTML = slots
    .map(
      (slot) => `
            <div class="calendar-slot p-3 border border-border rounded-lg cursor-pointer text-center hover:border-primary-600" 
                 onclick="selectTimeSlot(this)">
                ${slot}
            </div>
        `
    )
    .join("");
}

function selectTimeSlot(element) {
  document.querySelectorAll(".calendar-slot").forEach((el) => {
    el.classList.remove("selected");
  });
  element.classList.add("selected");
}

function confirmBooking() {
  const selectedDate = document.querySelector(
    "#calendarDays .bg-primary-600"
  );
  const selectedTime = document.querySelector(".calendar-slot.selected");

  if (!selectedDate || !selectedTime) {
    alert("الرجاء اختيار التاريخ والوقت");
    return;
  }

  alert(
    "تم تأكيد حجز الاستشارة بنجاح! سنرسل لك رسالة تأكيد عبر البريد الإلكتروني."
  );
}

// FAQ Functions
function toggleFAQ(element) {
  const isActive = element.classList.contains("active");

  // Close all FAQs
  document.querySelectorAll(".faq-item").forEach((item) => {
    item.classList.remove("active");
  });

  // Open clicked FAQ if it wasn't active
  if (!isActive) {
    element.classList.add("active");
  }
}

function searchFAQ() {
  const searchTerm = document
    .getElementById("faqSearch")
    .value.toLowerCase();
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector("h4").textContent.toLowerCase();
    const answer = item
      .querySelector(".faq-answer p")
      .textContent.toLowerCase();

    if (question.includes(searchTerm) || answer.includes(searchTerm)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// Chat Widget Functions
function toggleChat() {
  const chatWindow = document.getElementById("chatWindow");
  chatWindow.classList.toggle("active");
}

function sendChatMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) return;

  const chatMessages = document.getElementById("chatMessages");

  // Add user message
  chatMessages.innerHTML += `
            <div class="flex items-start justify-end space-x-2 rtl:space-x-reverse">
                <div class="bg-primary-600 text-white rounded-lg p-3 max-w-[80%]">
                    <p class="text-sm">${message}</p>
                </div>
            </div>
        `;

  input.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate bot response
  setTimeout(() => {
    chatMessages.innerHTML += `
              <div class="flex items-start space-x-2 rtl:space-x-reverse">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg class="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0110 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clip-rule="evenodd"/>
                      </svg>
                  </div>
                  <div class="bg-surface rounded-lg p-3 max-w-[80%]">
                      <p class="text-sm">شكراً لتواصلك معنا. سيقوم أحد ممثلينا بالرد عليك قريباً.</p>
                  </div>
              </div>
          `;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1000);
}

function handleChatKeyPress(event) {
  if (event.key === "Enter") {
    sendChatMessage();
  }
}

function sendQuickReply(message) {
  document.getElementById("chatInput").value = message;
  sendChatMessage();
}

// Initialize default contact method
document.addEventListener("DOMContentLoaded", () => {
  selectContactMethod("form");
});

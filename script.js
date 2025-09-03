// ===== Mobile menu toggle =====
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
if (mobileMenuButton && mobileMenu) {
  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// ===== Typing effect =====
const typedText = document.getElementById("typed-text");
const words = ["Digital Magic", "Beautiful Websites", "Amazing Apps"];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
  const current = words[wordIndex % words.length];
  if (isDeleting) {
    typedText.textContent = current.substring(0, --charIndex);
    if (charIndex <= 0) {
      isDeleting = false;
      wordIndex++;
      setTimeout(typeEffect, 400);
      return;
    }
  } else {
    typedText.textContent = current.substring(0, ++charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 80 : 140);
}
if (typedText) typeEffect();

// ===== Testimonials carousel =====
const testimonials = document.querySelectorAll(".testimonial-card");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
let testimonialIndex = 0;

function showTestimonial(i) {
  testimonials.forEach((t, idx) => t.classList.toggle("active", idx === i));
}
if (prevBtn && nextBtn && testimonials.length) {
  prevBtn.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(testimonialIndex);
  });
  nextBtn.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
  });
}

// ===== Dark mode (capsule) =====
const themeToggle = document.getElementById("theme-toggle");
const themeToggleMobile = document.getElementById("theme-toggle-mobile");
const toggleCircle = document.querySelector(".toggle-circle");
const root = document.documentElement;

// Apply saved theme
try {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    root.classList.add("dark");
    if (toggleCircle) toggleCircle.textContent = "☀️";
    if (themeToggleMobile) themeToggleMobile.textContent = "☀️ Toggle Light Mode";
  }
} catch (_) { /* localStorage may be blocked */ }

function applyThemeUI() {
  const dark = root.classList.contains("dark");
  if (toggleCircle) toggleCircle.textContent = dark ? "☀️" : "🌙";
  if (themeToggleMobile) themeToggleMobile.textContent = dark ? "☀️ Toggle Light Mode" : "🌙 Toggle Dark Mode";
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (_) {}
}

function toggleTheme() {
  root.classList.toggle("dark");
  applyThemeUI();
}

if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
if (themeToggleMobile) themeToggleMobile.addEventListener("click", toggleTheme);

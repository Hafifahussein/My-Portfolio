// === Theme toggle with localStorage ===
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function setTheme(mode) {
  if (mode === "light") {
    root.setAttribute("data-theme", "light");
  } else {
    root.removeAttribute("data-theme");
  }
  localStorage.setItem("theme", mode);
}

const saved = localStorage.getItem("theme");
if (saved === "light") setTheme("light");

themeToggle.addEventListener("click", () => {
  const isLight = root.getAttribute("data-theme") === "light";
  setTheme(isLight ? "dark" : "light");
});

// === Mobile menu toggle ===
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
  const expanded = menuBtn.getAttribute("aria-expanded") === "true" || false;
  menuBtn.setAttribute("aria-expanded", !expanded);
});

// === Form mock submission ===
const form = document.getElementById("contactForm");
const meta = document.getElementById("formMeta");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  meta.textContent = "✅ Thanks! Your message has been queued (demo only).";
  form.reset();
});

// === Reveal animation ===
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// === Footer year ===
document.getElementById("year").textContent = new Date().getFullYear();
// === End of script.js ===
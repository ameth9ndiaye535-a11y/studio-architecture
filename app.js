const languageToggle = document.querySelector("#languageToggle");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".section, .metrics, .contact, .project-card").forEach((element) => {
  element.classList.add("reveal");
});

if (!reducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const progress = document.querySelector(".scroll-progress span");
const hero = document.querySelector(".hero");
const heroCopy = document.querySelector(".hero-copy");
const heroImage = document.querySelector(".hero-image img");
const splitImage = document.querySelector(".split figure img");
const projectCards = document.querySelectorAll(".project-card");

let ticking = false;

function updateScrollEffects() {
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const pageProgress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
  progress.style.transform = `scaleX(${pageProgress})`;

  if (!reducedMotion) {
    if (hero) {
      const rect = hero.getBoundingClientRect();
      const heroProgress = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
      heroCopy.style.transform = `translateY(${heroProgress * 30}px)`;
      heroCopy.style.opacity = String(1 - heroProgress * 0.35);
      heroImage.style.transform = `scale(${1.08 - heroProgress * 0.08}) translateY(${heroProgress * 18}px)`;
    }

    if (splitImage) {
      const rect = splitImage.parentElement.getBoundingClientRect();
      const progressValue = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.min(1, Math.max(0, progressValue));
      splitImage.style.transform = `scale(1.12) translateY(${(clamped - 0.5) * -18}px)`;
    }

    projectCards.forEach((card, index) => {
      if (card.classList.contains("hidden")) return;
      const rect = card.getBoundingClientRect();
      const progressValue = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.min(1, Math.max(0, progressValue));
      card.style.transform = `translateY(${(0.5 - clamped) * (index % 2 === 0 ? 18 : -12)}px)`;
    });
  }

  ticking = false;
}

function requestScrollUpdate() {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollEffects);
    ticking = true;
  }
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);
updateScrollEffects();

languageToggle.addEventListener("click", () => {
  const french = document.documentElement.lang === "fr";
  const language = french ? "en" : "fr";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-fr][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  languageToggle.textContent = french ? "FR" : "EN";
});

const filters = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll("[data-category]");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    projects.forEach((project) => {
      const visible = filter.dataset.filter === "all"
        || project.dataset.category === filter.dataset.filter;
      project.classList.toggle("hidden", !visible);
    });
  });
});

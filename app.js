const languageToggle = document.querySelector("#languageToggle");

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

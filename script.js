// Mobile navigation toggle and interactive era filter for the Battle History timeline

const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const timelineItems = document.querySelectorAll("#history-timeline .timeline-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedEra = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    timelineItems.forEach((item) => {
      const matches = selectedEra === "all" || item.dataset.era === selectedEra;
      item.classList.toggle("is-hidden", !matches);
    });
  });
});
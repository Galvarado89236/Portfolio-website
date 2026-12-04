document.documentElement.classList.add("has-js");

const hero = document.querySelector(".hero");
const carousel = document.querySelector(".carousel");
const cards = Array.from(document.querySelectorAll(".project-card"));
const activeDiscipline = document.querySelector("#active-discipline");
const activeProject = document.querySelector("#active-project");
const carouselTrack = document.querySelector(".carousel-track");
const carouselCount = document.querySelector("#carousel-count");

const projects = [
  { key: "karate", discipline: "Logo Design", title: "Karate Cowboys" },
  { key: "ziza", discipline: "Branding Identity", title: "Ziza Hot Sauce" },
  { key: "cities", discipline: "Layout Design", title: "Europe’s Cities Book" }
];

let activeIndex = 1;
let pointerStartX = null;
let suppressClick = false;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setActiveProject(index, moveTrack = true) {
  activeIndex = (index + projects.length) % projects.length;
  const project = projects[activeIndex];

  hero.dataset.active = project.key;
  activeDiscipline.textContent = project.discipline;
  activeProject.textContent = project.title;
  carouselCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  cards.forEach((card) => {
    const isActive = card.dataset.project === project.key;
    card.classList.toggle("is-active", isActive);
    if (isActive) card.setAttribute("aria-current", "true");
    else card.removeAttribute("aria-current");
  });

  if (moveTrack) {
    // Move the fixed-order card row as the selected project changes.
    const shift = (1 - activeIndex) * Math.min(72, window.innerWidth * 0.07);
    carouselTrack.style.setProperty("--track-shift", `${shift}px`);
  }
}

if (hero && carousel) {
  cards.forEach((card) => {
    const selectCard = () => {
      const projectIndex = projects.findIndex((project) => project.key === card.dataset.project);
      if (projectIndex !== -1) setActiveProject(projectIndex, false);
    };
    card.addEventListener("pointerenter", selectCard);
    card.addEventListener("focus", selectCard);
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveProject(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveProject(activeIndex + 1);
    }
  });

  carousel.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    pointerStartX = event.clientX;
  });

  carousel.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) < 42) return;

    suppressClick = true;
    setActiveProject(activeIndex + (distance < 0 ? 1 : -1));
    window.setTimeout(() => { suppressClick = false; }, 0);
  });
  carousel.addEventListener("pointercancel", () => { pointerStartX = null; });
  carousel.addEventListener("click", (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  });

  setActiveProject(activeIndex);

  const introSeen = sessionStorage.getItem("portfolioIntroSeen") === "true";
  if (!reduceMotion && !introSeen) {
    sessionStorage.setItem("portfolioIntroSeen", "true");
    hero.classList.add("is-intro");
    window.setTimeout(() => hero.classList.remove("is-intro"), 5450);
  }
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

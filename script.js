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
let isMobileDrag = false;
let suppressClick = false;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobileCarousel = window.matchMedia("(max-width: 760px)");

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
    if (mobileCarousel.matches) {
      const cardIndex = projects.findIndex((item) => item.key === card.dataset.project);
      let position = (cardIndex - activeIndex + projects.length) % projects.length;
      if (position === 2) position = -1;
      card.classList.toggle("is-left", position === -1);
      card.classList.toggle("is-center", position === 0);
      card.classList.toggle("is-right", position === 1);
    } else {
      card.classList.remove("is-left", "is-center", "is-right");
    }
    if (isActive) card.setAttribute("aria-current", "true");
    else card.removeAttribute("aria-current");
  });

  if (mobileCarousel.matches) {
    carouselTrack.style.setProperty("--drag-offset", "0px");
  } else if (moveTrack) {
    // Move the fixed-order card row as the selected project changes.
    const shift = (1 - activeIndex) * Math.min(72, window.innerWidth * 0.07);
    carouselTrack.style.setProperty("--track-shift", `${shift}px`);
  }
}

if (hero && carousel) {
  cards.forEach((card) => {
    const selectCard = () => {
      if (isMobileDrag) return;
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
    if (event.button !== 0 && event.pointerType !== "touch") return;
    pointerStartX = event.clientX;
    isMobileDrag = mobileCarousel.matches;
    if (isMobileDrag) {
      carousel.setPointerCapture(event.pointerId);
      carouselTrack.classList.add("is-dragging");
    }
  });

  carousel.addEventListener("pointermove", (event) => {
    if (pointerStartX === null || !isMobileDrag) return;
    carouselTrack.style.setProperty("--drag-offset", `${event.clientX - pointerStartX}px`);
  });

  carousel.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    const wasMobileDrag = isMobileDrag;
    isMobileDrag = false;
    if (wasMobileDrag) {
      carouselTrack.classList.remove("is-dragging");
      carouselTrack.style.setProperty("--drag-offset", "0px");
    }
    if (Math.abs(distance) < (wasMobileDrag ? Math.min(60, carousel.clientWidth * 0.12) : 42)) return;

    suppressClick = true;
    setActiveProject(activeIndex + (distance < 0 ? 1 : -1));
    window.setTimeout(() => { suppressClick = false; }, 0);
  });
  carousel.addEventListener("pointercancel", () => {
    pointerStartX = null;
    isMobileDrag = false;
    carouselTrack.classList.remove("is-dragging");
    carouselTrack.style.setProperty("--drag-offset", "0px");
  });
  carousel.addEventListener("click", (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  });

  setActiveProject(activeIndex);

  if (!reduceMotion) {
    const introDuration = mobileCarousel.matches ? 5650 : 5450;
    hero.classList.add("is-intro");
    document.documentElement.classList.add("home-intro-lock");
    window.scrollTo(0, 0);
    window.setTimeout(() => hero.classList.remove("is-intro"), introDuration);
    window.setTimeout(() => document.documentElement.classList.remove("home-intro-lock"), introDuration + 450);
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

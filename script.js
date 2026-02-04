const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

const revealItems = document.querySelectorAll(".reveal");
const stats = document.querySelectorAll(".stat");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const animateCounter = (stat) => {
  const value = parseFloat(stat.dataset.counter);
  const isDecimal = stat.dataset.decimal === "true";
  const usePlus = stat.dataset.plus === "true";
  const useFormat = stat.dataset.format === "true";
  const duration = 1800;
  let start = 0;
  const startTime = performance.now();
  const numberEl = stat.querySelector(".stat-number");

  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const current = start + (value - start) * progress;
    let display = isDecimal ? current.toFixed(1) : Math.floor(current).toString();
    if (useFormat && !isDecimal) {
      display = Number(display).toLocaleString("es-MX");
    }
    if (usePlus && progress === 1) {
      display = `${display}+`;
    }
    numberEl.textContent = display;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

stats.forEach((stat) => statObserver.observe(stat));

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
  const button = item.querySelector(".accordion-button");
  button.addEventListener("click", () => {
    const isActive = item.classList.contains("active");
    accordionItems.forEach((other) => other.classList.remove("active"));
    if (!isActive) {
      item.classList.add("active");
    }
  });
});

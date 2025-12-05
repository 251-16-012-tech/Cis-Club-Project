// 1. Mobile Navigation Toggle (5 lines)
document.querySelector(".nav-toggle")?.addEventListener("click", () => {
  const menu = document.querySelector(".nav-menu");
  menu.classList.toggle("active");
});
document
  .querySelectorAll(".nav-menu a")
  .forEach((l) =>
    l.addEventListener("click", () =>
      document.querySelector(".nav-menu").classList.remove("active")
    )
  );

// 2. Hero Slider Auto-Advance (10 lines)
let idx = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const show = (n) => {
  slides.forEach((s) => s.classList.remove("active"));
  dots.forEach((d) => d.classList.remove("active"));
  slides[n % slides.length].classList.add("active");
  dots[n % slides.length].classList.add("active");
};
document
  .querySelector(".slider-btn.prev")
  ?.addEventListener("click", () => show(--idx));
document
  .querySelector(".slider-btn.next")
  ?.addEventListener("click", () => show(++idx));
dots.forEach((d, i) => d.addEventListener("click", () => show((idx = i))));
setInterval(() => show(++idx), 5000);
slides.forEach((s) =>
  s.addEventListener("click", () => {
    const modal = document.getElementById("imageModal");
    if (modal) {
      modal.querySelector(".modal-image").src = s.dataset.image;
      modal.querySelector(".modal-title").textContent = s.dataset.title;
      modal.classList.add("show");
    }
  })
);

// 3. Modal Controls (3 lines)
const modal = document.getElementById("imageModal");
modal
  ?.querySelector(".modal-close")
  ?.addEventListener("click", () => modal.classList.remove("show"));
document.addEventListener(
  "keydown",
  (e) => e.key === "Escape" && modal.classList.remove("show")
);

// 4. Scroll-to-Top (2 lines)
window.addEventListener("scroll", () =>
  document
    .querySelector(".scroll-top")
    ?.classList.toggle("visible", window.scrollY > 300)
);
document
  .querySelector(".scroll-top")
  ?.addEventListener("click", () => window.scrollTo(0, 0));

// 5. Event Filter (5 lines)
document.querySelectorAll(".filter-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document
      .querySelectorAll(".event-card")
      .forEach(
        (c) =>
          (c.style.display =
            f === "all" || c.dataset.category === f ? "block" : "none")
      );
  })
);

// 6. Form Validation (6 lines)
document.querySelectorAll("form").forEach((form) =>
  form.addEventListener("submit", (e) => {
    const valid = Array.from(form.querySelectorAll("[required]")).every(
      (inp) => {
        const ok =
          inp.value.trim() &&
          (!inp.type.includes("email") ||
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value));
        inp.classList.toggle("error", !ok);
        return ok;
      }
    );
    if (!valid) e.preventDefault();
  })
);

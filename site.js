const pageName = document.body.dataset.page;
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

document.querySelectorAll(`[data-nav="${pageName}"]`).forEach((link) => {
  link.setAttribute("aria-current", "page");
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation?.classList.toggle("is-open", !isExpanded);
});

/* minimal smooth wheel scroll on desktop mouse (native on touch and trackpads) */
(() => {
  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let target = window.scrollY;
  let current = window.scrollY;
  let running = false;

  const tick = () => {
    const diff = target - current;
    if (Math.abs(diff) < 0.6) {
      window.scrollTo(0, target);
      running = false;
      return;
    }
    current += diff * 0.16;
    window.scrollTo(0, current);
    requestAnimationFrame(tick);
  };

  addEventListener("wheel", (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (Math.abs(e.deltaY) < 40 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    let el = e.target;
    while (el && el !== document.body && el !== document.documentElement) {
      const ov = getComputedStyle(el).overflowY;
      if ((ov === "auto" || ov === "scroll") && el.scrollHeight > el.clientHeight) return;
      el = el.parentElement;
    }
    e.preventDefault();
    if (!running) {
      current = window.scrollY;
      target = window.scrollY;
    }
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    target = Math.max(0, Math.min(max, target + e.deltaY * 0.92));
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }, { passive: false });

  addEventListener("scroll", () => {
    if (!running) {
      current = window.scrollY;
      target = window.scrollY;
    }
  }, { passive: true });
})();

/* smooth in-page anchor links */
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented) return;
  const hash = a.getAttribute("href");
  if (!hash || hash === "#") return;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  try { history.replaceState(null, "", hash); } catch (err) {}
});

// Delight layer behaviour: pause control for moving cakes, count-up stats, order-page chat bubbles.
// Everything is a progressive enhancement; reduced motion keeps the final static state.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;

// 1. Pause / play the cake wall and ribbon (WCAG 2.2.2). Remembered for the visit.
const KEY = "amb-motion-paused";
const labels = root.lang.startsWith("fr")
  ? { pause: "Mettre en pause le défilement des gâteaux", play: "Relancer le défilement des gâteaux" }
  : { pause: "Pause the moving cakes", play: "Play the moving cakes" };
const setPaused = (p: boolean) => {
  root.classList.toggle("motion-paused", p);
  document.querySelectorAll<HTMLButtonElement>("[data-motion-toggle]").forEach((b) => b.setAttribute("aria-label", p ? labels.play : labels.pause));
  try { sessionStorage.setItem(KEY, p ? "1" : "0"); } catch {}
};
try { if (sessionStorage.getItem(KEY) === "1") setPaused(true); } catch {}
document.querySelectorAll<HTMLButtonElement>("[data-motion-toggle]").forEach((b) =>
  b.addEventListener("click", () => setPaused(!root.classList.contains("motion-paused"))));

// 2. Count-up for the "by the numbers" stats (years are left alone).
if (!reduce && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target as HTMLElement;
    const final = el.dataset.final!;
    const n = parseInt(final.replace(/\D/g, ""), 10);
    const sep = final.match(/\D/)?.[0] ?? "";
    const fmt = (v: number) => (sep && v >= 1000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(v));
    const t0 = performance.now(), dur = n > 100 ? 1400 : 900;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? fmt(Math.round(n * eased)) : final;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  document.querySelectorAll<HTMLElement>(".stat b").forEach((b) => {
    const final = b.textContent!.trim();
    const n = parseInt(final.replace(/\D/g, ""), 10);
    if (!n || (n >= 1900 && n <= 2100)) return;
    b.dataset.final = final;
    b.setAttribute("aria-label", final);
    b.textContent = "0";
    io.observe(b);
  });
}

// 3. Order page: the sample chat plays when it scrolls into view.
const mocks = document.querySelectorAll<HTMLElement>(".chat-mock");
if (mocks.length) {
  if (reduce || !("IntersectionObserver" in window)) mocks.forEach((m) => m.classList.add("play"));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("play"); io.unobserve(e.target); }
    }), { threshold: 0.4 });
    mocks.forEach((m) => io.observe(m));
  }
}

// Slides the two background hexagon layers (style.css) at a fraction of the scroll speed.
(() => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  let queued = false;
  const paint = () => { queued = false; root.style.setProperty('--scroll', still.matches ? '0' : String(Math.round(window.scrollY))); };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  still.addEventListener('change', paint);
  paint();
})();

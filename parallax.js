// Moves the background at a fraction of the scroll speed: the two honeycomb layers (style.css, through --scroll)
// and a few large, faded module hexagons added here.
(() => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  // type, left (% of width), starting height (% of one loop), size (px), speed, tilt (degrees)
  const floaters = [
    ['Arp', 3, 16, 190, 0.18, -12], ['Synth', 82, 34, 250, 0.1, 9], ['DrumPattern', 9, 66, 150, 0.26, 14],
    ['Chord', 72, 82, 130, 0.34, -8], ['Merger', 44, 98, 210, 0.14, 6], ['MidiIn', 90, 4, 110, 0.4, 16],
  ].map(([type, left, top, size, speed, tilt]) => {
    const el = document.createElement('img');
    el.src = `img/hex-${type}.svg`; el.alt = ''; el.className = 'floater'; el.setAttribute('aria-hidden', 'true');
    el.style.left = `${left}%`; el.style.width = `${size}px`;
    document.body.append(el);
    return { el, top, size, speed, tilt };
  });
  let queued = false;
  const paint = () => {
    queued = false;
    const y = still.matches ? 0 : window.scrollY;
    root.style.setProperty('--scroll', String(Math.round(y)));
    for (const f of floaters) {
      const loop = innerHeight + f.size * 2;   // wraps only while off screen
      const at = ((((f.top / 100) * loop - y * f.speed) % loop) + loop) % loop - f.size;
      f.el.style.transform = `translate3d(0, ${at.toFixed(1)}px, 0) rotate(${f.tilt}deg)`;
    }
  };
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', later, { passive: true });
  addEventListener('resize', later);
  still.addEventListener('change', paint);
  paint();
})();

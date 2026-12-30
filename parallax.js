// A few large, faded module hexagons behind the page, each moving at a fraction of the scroll speed.
(() => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  // each page has its own hexagons
  const types = {
    modules: ['Euclid', 'Scale', 'Delay', 'Filter', 'Strum', 'CcLfo'],
    learn: ['Sampler', 'Humanize', 'Markov', 'Compressor', 'AudioOut', 'Glide'],
    mcp: ['Progression', 'Reverb', 'StepSeq', 'Transpose', 'Plugin', 'Life'],
  }[location.pathname.split('/').pop().replace(/\.html$/, '')] ?? ['Arp', 'Synth', 'DrumPattern', 'Chord', 'Merger', 'MidiIn'];
  // left (% of width), starting height (% of one loop), size (px), speed, tilt (degrees)
  const floaters = [
    [3, 16, 190, 0.18, -12], [82, 34, 250, 0.1, 9], [9, 66, 150, 0.26, 14],
    [72, 82, 130, 0.34, -8], [44, 98, 210, 0.14, 6], [90, 4, 110, 0.4, 16],
  ].map(([left, top, size, speed, tilt], i) => {
    const type = types[i];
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

// A few large, faded module hexagons behind the page. They stay where they are.
(() => {
  // each page has its own hexagons
  const types = {
    modules: ['Euclid', 'Scale', 'Delay', 'Filter', 'Strum', 'CcLfo'],
    learn: ['Sampler', 'Humanize', 'Markov', 'Compressor', 'AudioOut', 'Glide'],
    mcp: ['Progression', 'Reverb', 'StepSeq', 'Transpose', 'Plugin', 'Life'],
  }[location.pathname.split('/').pop().replace(/\.html$/, '')] ?? ['Arp', 'Synth', 'DrumPattern', 'Chord', 'Merger', 'MidiIn'];
  // left (% of width), top (% of height), size (px), tilt (degrees)
  [[3, 16, 190, -12], [82, 24, 250, 9], [9, 66, 150, 14], [72, 74, 130, -8], [44, 86, 210, 6], [91, 4, 110, 16]].forEach(([left, top, size, tilt], i) => {
    const el = document.createElement('img');
    el.src = `img/hex-${types[i]}.svg`; el.alt = ''; el.className = 'floater'; el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `left:${left}%; top:${top}%; width:${size}px; transform:rotate(${tilt}deg)`;
    document.body.append(el);
  });
})();

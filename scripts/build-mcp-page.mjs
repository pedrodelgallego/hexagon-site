// Writes site/mcp.html: an imagined session with an agent, with diagrams drawn from the app's own icons and colours.
// Run:  node --experimental-strip-types scripts/build-mcp-page.mjs
import fs from 'node:fs';
import path from 'node:path';
import { svgIcon } from './icon-svg.mjs';
import { appModule, siteRoot } from './app.mjs';
const { categoryHue } = await appModule('ui/src/model.ts');

const HEX = (r) => [[0, -r], [r * 0.866, -r / 2], [r * 0.866, r / 2], [0, r], [-r * 0.866, r / 2], [-r * 0.866, -r / 2]].map((p) => p.map((v) => Math.round(v * 10) / 10).join(',')).join(' ');
const CAT = { Euclid: 'generative', DrumPattern: 'generative', Progression: 'generative', StepSeq: 'generative', Synth: 'audio', Filter: 'audio', Reverb: 'audio', AudioOut: 'audio' };

const hex = (x, y, r, type, label, fresh) => `<g transform="translate(${x} ${y})" style="--hue:${categoryHue[CAT[type]]}">${fresh ? `<polygon class="ring" points="${HEX(r + 9)}"/>` : ''}<polygon class="tile" points="${HEX(r)}"/><g transform="scale(${r / 2})" stroke-linecap="round" stroke-linejoin="round">${svgIcon(type)}</g><text y="${r + 20}">${label}</text></g>`;

// ---- the patch, growing over the session: [id, type, label, column, row, chapter it appears in] ----
const MODULES = [
  ['beat', 'Euclid', 'Beat', 0, 0, 1], ['boom', 'Synth', 'Boom', 1, 0, 1], ['out', 'AudioOut', 'Speakers', 4, 1, 1],
  ['drums', 'DrumPattern', 'Drums', 0, 1, 2], ['tick', 'Synth', 'Tick', 1, 1, 2],
  ['chords', 'Progression', 'Chords', 0, 2, 3], ['cloud', 'Synth', 'Cloud', 1, 2, 3], ['cave', 'Reverb', 'Cave', 3, 2, 3],
  ['bass', 'StepSeq', 'Bass line', 0, 3, 3], ['low', 'Synth', 'Bass', 1, 3, 3],
  ['filter', 'Filter', 'Filter', 2, 2, 5],
];
const CABLES = [['beat', 'boom'], ['boom', 'out'], ['drums', 'tick'], ['tick', 'out'], ['chords', 'cloud'], ['cloud', 'cave'], ['cave', 'out'], ['bass', 'low'], ['low', 'out'], ['cloud', 'filter'], ['filter', 'cave']];

function patch(chapter, title) {
  const here = MODULES.filter((m) => m[5] <= chapter), by = new Map(here.map((m) => [m[0], m]));
  const at = (m) => [46 + m[3] * 104, 46 + m[4] * 106];
  const rows = Math.max(...here.map((m) => m[4])) + 1;
  const wires = CABLES.filter(([a, b]) => by.has(a) && by.has(b) && !(chapter >= 5 && a === 'cloud' && b === 'cave')).map(([a, b]) => {
    const [x1, y1] = at(by.get(a)), [x2, y2] = at(by.get(b)), audio = CAT[by.get(a)[1]] === 'audio';
    const start = x1 + 32, end = x2 - 32, turn = end - 14;
    return `<path class="wire${audio ? ' audio' : ''}" d="M${start} ${y1}H${turn}V${y2}H${end}"/><path class="head${audio ? ' audio' : ''}" d="M${end - 9} ${y2 - 6}L${end + 1} ${y2}L${end - 9} ${y2 + 6}Z"/>`;
  }).join('');
  return `<figure class="diagram"><div class="scroll"><svg viewBox="0 0 508 ${rows * 106 + 6}" role="img" aria-label="${title}">${wires}${here.map((m) => hex(...at(m), 34, m[1], m[2], m[5] === chapter)).join('')}</svg></div><figcaption>${title}</figcaption></figure>`;
}

const shot = (file, w, h, alt, caption) => `<figure><a href="img/${file}" title="Open full size"><img class="shot" loading="lazy" src="img/${file}" width="${w}" height="${h}" alt="${alt}"></a><figcaption>${caption}</figcaption></figure>`;

const CHAPTERS = [
  { time: '0 min', title: 'An empty grid', you: 'Make something slow and deep. Start with a kick.', tools: ['reads the blocks', 'sets the tempo', 'adds blocks'],
    agent: 'Done. I set the speed and added a kick.', show: patch(1, 'Three blocks') },
  { time: '1 min', title: 'Drums', you: 'Add soft hats.', tools: ['adds blocks', 'writes a pattern'],
    agent: 'Added.', show: patch(2, 'Drums added'), more: shot('drums.webp', 1920, 1200, 'A drum pattern window open over a patch.', 'You can edit the drums') },
  { time: '3 min', title: 'Chords and bass', you: 'Add chords, bass and some space.', tools: ['adds blocks', 'writes patterns', 'sets knobs'],
    agent: 'Added chords, a bass line and reverb.', show: patch(3, 'Four parts'), more: shot('synth.webp', 1920, 1200, 'The synth window with waveform buttons and knobs.', 'You can turn the same knobs') },
  { time: '5 min', title: 'Mara takes over', you: 'I will write the bass.', tools: ['reads your changes', 'edits'],
    agent: 'OK. I will keep your changes.', more: shot('sequencer.webp', 1920, 1200, 'A step sequencer window with eight coloured steps.', 'Writing the bass') },
  { time: '6 min', title: 'Too muddy', you: 'The low end is muddy. Can you hear it?', tools: ['listens', 'measures the sound', 'adds a filter', 'turns a knob'],
    agent: 'I cannot hear, but I can measure. I filtered the chords.', show: patch(5, 'Filter added') },
  { time: '8 min', title: 'A song', you: 'Make it a full song.', tools: ['makes sections', 'saves who plays', 'orders the song', 'plays it'],
    agent: 'Done: intro, build, drop, ending.', more: shot('song.webp', 1920, 1000, 'The song bar with numbered parts above the patch.', 'The song bar') },
  { time: '10 min', title: 'Undo', you: 'The drop was better before.', tools: ['checks the history', 'undoes'],
    agent: 'Undone.', more: `<p class="outro">Mara saves the song.</p>` },
];

// a plain robot head, one colour (it takes the text colour)
const ROBOT = `<svg class="robot" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4.5M2 13v3M22 13v3M9.5 17h5"/><circle cx="12" cy="3.5" r="1"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/></svg>`;

const chapter = (c, i) => `    <li class="chapter">
      <div class="marker"><svg viewBox="-30 -30 60 60" aria-hidden="true"><polygon points="${HEX(28)}"/><text y="7">${i + 1}</text></svg></div>
      <div class="side mara">
        <h2><span class="time">${c.time}</span> ${c.title}</h2>
        <p class="bubble you"><b>Mara</b> ${c.you}</p>
        ${c.show ?? ''}
      </div>
      <div class="side bot">
        <div class="says"><span class="avatar">${ROBOT}</span><p class="bubble agent"><b>Agent</b> ${c.agent}</p></div>
        <ul class="tools" aria-label="What the agent does">${c.tools.map((t) => `<li>${t}</li>`).join('')}</ul>
        ${c.more ?? ''}
      </div>
    </li>`;

const html = `<!doctype html>
<!-- Generated by scripts/build-mcp-page.mjs. Do not edit by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MCP · HEXAGON</title>
<meta name="description" content="An AI agent can control HEXAGON over MCP.">
<meta name="theme-color" content="#160c36">
<link rel="icon" href="img/icon.png">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <a class="brand" href="index.html"><img src="img/icon.png" alt="" width="32" height="32"> HEXAGON</a>
  <nav>
    <a href="index.html#features">Features</a>
    <a href="modules.html">Modules</a>
    <a href="learn.html">Learn</a>
    <a href="mcp.html" aria-current="page">MCP</a>
  </nav>
</header>

<main id="main" class="journey">
  <section class="hero">
    <div class="wrap">
      <h1>Fully controllable via <span>MCP</span></h1>
      <p class="lead">Tell an AI agent what you want. It does it while you watch. You can undo any change.</p>
    </div>
  </section>

  <div class="wrap">
    <h2 class="story">Ten minutes with Mara</h2>
    <p class="imagined">Mara is made up. The features are real.</p>
    <ol class="timeline">
${CHAPTERS.map(chapter).join('\n')}
    </ol>
  </div>
</main>

<footer>
  <a class="social" href="https://www.instagram.com/pdgv.music/" aria-label="PDGV.music on Instagram" rel="me noopener">
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none"/></svg>
  </a>
  <p>Built with 🤍</p>
</footer>
</body>
</html>
`;
fs.writeFileSync(path.join(siteRoot, 'site/mcp.html'), html);
console.log('site/mcp.html written');

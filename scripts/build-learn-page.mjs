// Writes site/learn.html: an imagined first song, told level by level. The app's words in it are the real step texts of "My First Song".
// Run:  node --experimental-strip-types scripts/build-learn-page.mjs
import fs from 'node:fs';
import path from 'node:path';
import { svgIcon } from './icon-svg.mjs';
import { appModule, siteRoot } from './app.mjs';
const { categoryHue } = await appModule('ui/src/model.ts');

const HEX = (r) => [[0, -r], [r * 0.866, -r / 2], [r * 0.866, r / 2], [0, r], [-r * 0.866, r / 2], [-r * 0.866, -r / 2]].map((p) => p.map((v) => Math.round(v * 10) / 10).join(',')).join(' ');
const CAT = { Euclid: 'generative', DrumPattern: 'generative', Progression: 'generative', StepSeq: 'generative', Synth: 'audio', Delay: 'audio', Reverb: 'audio', AudioOut: 'audio', MidiIn: 'io', NoteMemory: 'transform', Scale: 'transform' };

const brick = ([type, label]) => `<li style="--hue:${categoryHue[CAT[type]]}"><svg viewBox="-30 -30 60 60" aria-hidden="true"><polygon points="${HEX(28)}"/><g transform="scale(14)" stroke-linecap="round" stroke-linejoin="round">${svgIcon(type)}</g></svg>${label}</li>`;
const APP = `<svg class="robot" viewBox="-12 -12 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><polygon points="${HEX(10)}"/><path d="M-4 3V1M0 3V-2M4 3V-4"/></svg>`;

const CHAPTERS = [
  { time: '0 min', title: 'Pick a song', you: 'I am new. Where do I start?', app: 'Open Help, Songs, My First Song. It has 14 levels.',
    shot: 'levels', alt: 'The list of fourteen levels of My First Song.', caption: 'It opens in a new tab' },
  { time: '1 min', title: 'The Heartbeat', you: 'What is the faint hexagon?', app: 'Tap it to add the speakers.',
    bricks: [['Euclid', 'Beat'], ['Synth', 'Boom'], ['AudioOut', 'Speakers']], shot: 'faint', alt: 'A faint speaker hexagon marked: click the faint AudioOut.', caption: 'It shows where the block goes' },
  { time: '2 min', title: 'The first sound', you: 'How do I join them?', app: 'Tap Beat, then Boom.',
    shot: 'heartbeat', alt: 'Two modules lit up with a dashed cable between them.', caption: 'The step is lit up' },
  { time: '4 min', title: 'The Groove', you: 'I hear it! What next?', app: 'Add drums and send them to the speakers.',
    bricks: [['DrumPattern', 'Drums'], ['Synth', 'Tick']], shot: 'groove', alt: 'The groove level: a second lane joins the beat.', caption: 'Finished steps turn green' },
  { time: '5 min', title: 'The Low Road', you: 'It needs bass.', app: 'Add a bass line. It starts from one note.',
    bricks: [['MidiIn', 'Keys'], ['NoteMemory', 'Home note'], ['StepSeq', 'Bass line'], ['Synth', 'Bass']], shot: 'bass', alt: 'A bass lane being cabled in.', caption: 'Pick the note on the piano' },
  { time: '7 min', title: 'Colours', you: 'Can it sound sad?', app: 'Add chords. Chords set the mood.',
    bricks: [['Progression', 'Chords'], ['Synth', 'Cloud']], shot: 'chords', alt: 'A chord lane, marked done.', caption: 'Done' },
  { time: '8 min', title: 'Your Tune', you: 'What if I play a wrong note?', app: 'Safe notes fixes wrong notes.',
    bricks: [['StepSeq', 'Tune'], ['Scale', 'Safe notes'], ['Synth', 'Singer']], shot: 'tune', alt: 'The melody lane, with Safe notes between the tune and the singer.', caption: 'The melody' },
  { time: '10 min', title: 'The Cave', you: 'I am stuck.', app: 'Press Do it for me.',
    bricks: [['Delay', 'Echo'], ['Reverb', 'Cave']], shot: 'cave', alt: 'Echo and reverb added to the patch.', caption: 'Echo and reverb' },
  { time: '12 min', title: 'Sections', you: 'How do I make a song?', app: 'Make parts, put them in order, press play.',
    shot: 'sections', alt: 'The full patch with some lanes muted for the intro.', caption: 'The intro' },
];

const chapter = (c, i) => `    <li class="chapter">
      <div class="marker"><svg viewBox="-30 -30 60 60" aria-hidden="true"><polygon points="${HEX(28)}"/><text y="7">${i + 1}</text></svg></div>
      <div class="side mara">
        <h2><span class="time">${c.time}</span> ${c.title}</h2>
        <p class="bubble you"><b>Theo</b> ${c.you}</p>
        ${c.bricks ? `<ul class="bricks" aria-label="New modules">${c.bricks.map(brick).join('')}</ul>` : ''}
      </div>
      <div class="side bot">
        <div class="says"><span class="avatar">${APP}</span><p class="bubble agent"><b>HEXAGON</b> ${c.app}</p></div>
        <figure><a href="img/learn-${c.shot}.webp" title="Open full size"><img class="shot" loading="lazy" src="img/learn-${c.shot}.webp" width="1600" height="1000" alt="${c.alt}"></a><figcaption>${c.caption}</figcaption></figure>
      </div>
    </li>`;

const card = ([title, text]) => `      <li><h3>${title}</h3><p>${text}</p></li>`;
const STYLES = [
  ['Techno and EDM', 'Techno, house, trance and more.'],
  ['Reggaeton', 'Ten songs, from the 1990s to today.'],
  ['Breaks and beats', 'Jungle, drum and bass, lo-fi, trip hop.'],
  ['Electronic roots', 'Chiptune, synthwave, electro, dub reggae.'],
  ['Ambient', 'Fifteen slow pieces.'],
  ['Drone', 'Ten long, held sounds.'],
  ['Techniques', 'Bass lines, grooves, melodies and mixing.'],
];
const LESSONS = [
  ['Notes', 'Scales, chords and arpeggios.'],
  ['Time', 'Steps, drums, rhythm and tempo.'],
  ['Chance', 'Random notes that stay in key.'],
  ['Sound', 'The synth and effects.'],
  ['Control', 'Splits, layers and knobs.'],
  ['Your gear', 'Synths, keyboards and plug-ins.'],
  ['When it goes wrong', 'No sound, stuck notes.'],
];

const html = `<!doctype html>
<!-- Generated by scripts/build-learn-page.mjs. Do not edit by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Learn · HEXAGON</title>
<meta name="description" content="Learn music by building songs, one level at a time.">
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
    <a href="learn.html" aria-current="page">Learn</a>
    <a href="mcp.html">MCP</a>
  </nav>
</header>

<main id="main" class="journey">
  <section class="hero">
    <div class="wrap">
      <h1>Learn by building <span>songs</span></h1>
      <p class="lead">Add one block at a time and hear what it does.</p>
    </div>
  </section>

  <div class="wrap">
    <h2 class="story">Theo's first song</h2>
    <p class="imagined">Theo is made up. The song and screenshots are real.</p>
    <ol class="timeline">
${CHAPTERS.map(chapter).join('\n')}
    </ol>

    <section id="songs">
      <h2>75 songs</h2>
      <ul class="cards">
${STYLES.map(card).join('\n')}
      </ul>
    </section>
    <section id="lessons">
      <h2>Close to 300 short lessons</h2>
      <ul class="cards">
${LESSONS.map(card).join('\n')}
      </ul>
    </section>
    <section id="own">
      <h2>Write your own</h2>
      <p>A lesson is a small text file. Load it and it appears in the app. An AI agent can use lessons too, over <a href="mcp.html">MCP</a>.</p>
    </section>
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
fs.writeFileSync(path.join(siteRoot, 'site/learn.html'), html);
console.log('site/learn.html written');

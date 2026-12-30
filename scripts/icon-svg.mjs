// The app's module icons as SVG, for the website's page generators.
import { appModule } from './app.mjs';
const { drawIcon } = await appModule('ui/src/icons.ts');

const n = (v) => Math.round(v * 1000) / 1000;

/** A canvas-like recorder that turns the app's icon drawing calls into SVG elements. */
export function svgIcon(type) {
  const out = []; let d = '';
  const paint = (attrs) => out.push(`<path d="${d.trim()}" ${attrs}/>`);
  const c = {
    lineWidth: 1, lineCap: 'round', lineJoin: 'round', strokeStyle: '#fff', fillStyle: '#fff', shadowColor: '', shadowBlur: 0,
    save() {}, restore() {}, translate() {}, scale() {},
    beginPath() { d = ''; }, closePath() { d += 'Z '; },
    moveTo(x, y) { d += `M${n(x)} ${n(y)} `; }, lineTo(x, y) { d += `${d ? 'L' : 'M'}${n(x)} ${n(y)} `; },
    rect(x, y, w, h) { d += `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z `; },
    arc(x, y, r, a0, a1) {                                       // drawn as short straight pieces: simple, and exact enough at icon size
      let sweep = a1 - a0; if (Math.abs(sweep) >= Math.PI * 2) sweep = Math.PI * 2; else if (sweep < 0) sweep += Math.PI * 2;
      const steps = Math.max(4, Math.ceil(Math.abs(sweep) * 8));
      for (let i = 0; i <= steps; i++) { const a = a0 + sweep * (i / steps); this[i === 0 && !d ? 'moveTo' : 'lineTo'](x + r * Math.cos(a), y + r * Math.sin(a)); }
    },
    stroke() { paint(`fill="none" stroke="${this.strokeStyle}" stroke-width="${n(this.lineWidth)}"`); },
    fill() { paint(`fill="${this.fillStyle}"`); },
  };
  drawIcon(c, type, 0, 0, 1);
  return out.join('');
}

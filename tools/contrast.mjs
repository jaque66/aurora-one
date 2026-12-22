/* Aurora One 2.0 – audyt kontrastu tokenow motywow (src/theme.js), bez tabletu.
   Dla kazdego motywu, akcentu i trybu liczy kontrast WCAG par: tekst / tekst pomocniczy na kafelku i polu w kafelku (>= 4.5),
   kolory stanu, akcent i "wlaczone" na kafelku (>= 3). Polprzezroczysty kafelek mieszany z kazdym kolorem tla (najgorszy wynik).
   Uruchomienie: node tools/contrast.mjs [--all]   (kod wyjscia 1, gdy cos ponizej progu) */
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const T = new Function(readFileSync(path.join(HERE, '../src/theme.js'), 'utf8') + '; return {AO_TOK, AO_PL_SETS, AO_MY_ACC, AO_ST_ACC, AO_LCOL, AO_OWN_DEF, aoTok, aoPlVars, aoMyTokens, aoOwnTokens};')();

function hsl2rgb(h, s, l) { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return [f(0) * 255, f(8) * 255, f(4) * 255]; }
function parse(c) {   /* -> [r, g, b, a] */
  c = String(c).trim(); let m;
  if ((m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c))) { let x = m[1]; if (x.length === 3) x = x.split('').map((y) => y + y).join(''); return [parseInt(x.slice(0, 2), 16), parseInt(x.slice(2, 4), 16), parseInt(x.slice(4, 6), 16), 1]; }
  if ((m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?\s*\)$/.exec(c))) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
  if ((m = /^hsl\(\s*([\d.]+)[ ,]+([\d.]+)%[ ,]+([\d.]+)%\s*\)$/.exec(c))) return hsl2rgb(+m[1], +m[2], +m[3]).concat([1]);
  return null; }
const stops = (bg) => (String(bg).match(/#[0-9a-f]{3,6}\b|rgba?\([^)]*\)|hsl\([^)]*\)/gi) || [bg]).map(parse).filter(Boolean);
const over = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3])).concat([1]);
const lum = (c) => { const v = c.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

const PAIRS = [['ink', 'card', 4.5, 'tekst / kafelek'], ['mut', 'card', 4.5, 'tekst pomocniczy / kafelek'], ['ink', 'soft', 4.5, 'tekst / pole'], ['mut', 'soft', 4.5, 'tekst pomocniczy / pole'],
  ['on', 'card', 3, 'włączone / kafelek'], ['ori', 'card', 3, 'ciepły akcent (ikona) / kafelek'], ['ori', 'soft', 3, 'ciepły akcent (ikona) / pole'], ['grn2', 'card', 3, 'akcent / kafelek'], ['ok', 'card', 3, 'stan ok / kafelek'], ['warn', 'card', 3, 'uwaga / kafelek'], ['bad', 'card', 3, 'alarm / kafelek'], ['info', 'card', 3, 'info / kafelek']];

function check(name, V) {   /* V: {bg, card, soft, ink, ...} */
  const BG = stops(V.bg), res = [];
  const layer = (k) => { const c = parse(V[k]); if (!c) return null; return BG.map((b) => over(c, b)); };   /* kafelek na kazdym kolorze tla */
  PAIRS.forEach(([fg, bgk, min, lbl]) => { if (!V[fg] || !V[bgk]) return; const under = layer(bgk); if (!under) return; const f0 = parse(V[fg]); if (!f0) return;
    let worst = 99; under.forEach((u) => { const soft = bgk === 'soft' ? over(parse(V.soft), over(parse(V.card), u)) : u; worst = Math.min(worst, ratio(over(f0, soft), soft)); });
    if (bgk === 'soft') { worst = 99; BG.forEach((b) => { const s = over(parse(V.soft), over(parse(V.card), b)); worst = Math.min(worst, ratio(over(f0, s), s)); }); }
    res.push({name, lbl, r: worst, min, ok: worst >= min - 1e-9}); });
  return res; }

const rows = [], all = process.argv.includes('--all');
for (const dk of [false, true]) {
  const mode = dk ? 'ciemny' : 'jasny';
  rows.push(...check('Studio / ' + mode, T.aoTok('studio', dk)));
  ['studio', 'material'].forEach((b) => { const V = T.aoOwnTokens(Object.assign({}, T.AO_OWN_DEF, {base: b}), dk), o = {}; Object.keys(V).forEach((k) => { if (k.startsWith('--s-')) o[k.slice(4)] = V[k]; }); rows.push(...check('Własny (' + b + ') / ' + mode, o)); });
  Object.keys(T.AO_ST_ACC).forEach((k) => { const V = Object.assign(T.aoTok('studio', dk), T.AO_ST_ACC[k][dk ? 'dark' : 'light']); Object.keys(V).forEach((x) => { V[x] = String(V[x]).replace(/var\(--tc-([0-9a-f]{6}), (#[0-9a-f]{6})\)/g, (m, h, f) => (dk ? f : T.AO_LCOL['#' + h] || f)); }); rows.push(...check('Studio akcent ' + k + ' / ' + mode, V)); });
  T.AO_MY_ACC.filter((x) => x[2]).forEach((x) => { const v = T.aoMyTokens(x[2], dk), V = Object.assign(T.aoTok('studio', dk), {}); Object.keys(v).forEach((k) => { if (k.indexOf('--s-') === 0) V[k.slice(4)] = v[k]; }); rows.push(...check('Material You ' + x[1] + ' / ' + mode, V)); });
}
T.AO_PL_SETS.forEach((x) => { const V = T.aoTok('pulse', true), v = T.aoPlVars('pulse', x[0]); ['grn2', 'mint', 'on'].forEach((k) => { V[k] = v['--s-' + k]; }); rows.push(...check('Pulse ' + x[1], V)); });
['winter', 'xmas'].forEach((m) => { const V = T.aoTok(m, true), v = T.aoPlVars(m, ''); ['grn2', 'mint', 'on'].forEach((k) => { if (v['--s-' + k]) V[k] = v['--s-' + k]; }); rows.push(...check(m === 'winter' ? 'Zima' : 'Święta', V)); });

const bad = rows.filter((r) => !r.ok), by = {};
(all ? rows : bad).forEach((r) => { (by[r.name] = by[r.name] || []).push(r); });
Object.keys(by).forEach((n) => console.log(n.padEnd(34), by[n].map((r) => `${r.ok ? 'ok' : '✗'} ${r.lbl} ${r.r.toFixed(2)}`).join(' · ')));
console.log(`\nPar: ${rows.length}, poniżej progu: ${bad.length} (motywy: ${new Set(bad.map((r) => r.name)).size})`);
process.exit(bad.length ? 1 : 0);

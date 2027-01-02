/* ===== Aurora One 2.0 (etap 4): silnik motywow =====
   Jedno zrodlo kolorow: tokeny kazdego motywu dla trybu jasnego i ciemnego. Z tej tabeli powstaja reguly CSS motywow
   (PULSE_CSS) i z niej korzysta audyt kontrastu (tools/contrast.mjs). Tokeny:
   bg (tlo), card (kafelek), soft (pole w kafelku), ink (tekst), mut (tekst pomocniczy), bd (obramowanie), sh (cien),
   grn / grn2 (akcent ciemny / glowny), mint / mint2 (akcent jasny / jego tlo), or / orl (cieply akcent / jego tlo), on (wlaczone),
   ori (cieply akcent jako tekst / ikona; or - jako tlo), ok / warn / bad / info (kolory stanu - tekst i ikony na kafelku). */
const AO_TOK_KEYS = ['bg', 'card', 'ink', 'mut', 'grn', 'grn2', 'mint', 'mint2', 'or', 'orl', 'bd', 'sh', 'soft', 'on', 'ok', 'warn', 'bad', 'info'];
const AO_TOK = {
  studio: {
    light: {bg: 'linear-gradient(135deg, #d9e8f4 0%, #eef2f7 45%, #f3ede6 100%)', card: '#ffffff', ink: '#101d2b', mut: '#65707f', grn: '#0f2e4d', grn2: '#1f63a3', mint: '#7cc6f2', mint2: '#d4ebfa', or: '#f6a56f', orl: '#fbd9c4', bd: 'rgba(16,29,43,.06)', sh: '0 10px 30px rgba(16,29,43,.07)', soft: '#f1f4f8', on: '#2f8fdc', ori: '#c25e1c',
      ok: '#13855c', warn: '#9a6400', bad: '#c8283f', info: '#1f6fae'},
    dark: {bg: 'linear-gradient(135deg, #0a111a 0%, #0d141d 50%, #15120f 100%)', card: '#141d28', ink: '#e6edf5', mut: '#8d9bad', grn: '#0d2340', grn2: '#2c6db0', mint: '#6cc0f0', mint2: '#1a3550', or: '#f0a06a', orl: '#4a3326', bd: 'rgba(255,255,255,.06)', sh: '0 10px 30px rgba(0,0,0,.35)', soft: '#1b2533', on: '#5ab4f0', ori: '#f0a06a',
      ok: '#3fe0a5', warn: '#ffc24b', bad: '#ff5d73', info: '#5ec8f0'}},
  pulse: {   /* ciemne szklo; akcent z AO_PL_SETS */
    dark: {bg: 'linear-gradient(160deg, #050a1c 0%, #0a1430 48%, #12092a 100%)', card: 'rgba(20, 30, 62, .52)', ink: '#eef3ff', mut: 'rgba(206, 220, 255, .64)', grn: '#1b2c66', grn2: '#4d7cff', mint: '#66e3ff', mint2: 'rgba(102, 227, 255, .16)', or: '#ffb86b', orl: 'rgba(255, 184, 107, .18)', bd: 'rgba(150, 185, 255, .16)', sh: '0 18px 48px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 255, 255, .07)', soft: 'rgba(255, 255, 255, .06)', on: '#7aa8ff', ori: '#ffb86b',
      ok: '#3fe0a5', warn: '#ffc24b', bad: '#ff5d73', info: '#67e8f9'}},
  winter: {base: 'pulse', dark: {grn2: '#3f8fe0', mint: '#bfe6ff', on: '#9fd8ff'}, pl: ['#3f8fe0', '#9fd8ff', '#e6f6ff']},
  xmas: {base: 'pulse', dark: {bg: 'linear-gradient(160deg, #1a0a12 0%, #0d1a12 55%, #1a1208 100%)', card: 'rgba(70, 20, 30, .5)', ink: '#fff6ec', mut: 'rgba(255, 228, 200, .7)', grn: '#7a1624', grn2: '#e0414e', mint: '#ffd36b', mint2: 'rgba(255, 211, 107, .16)', bd: 'rgba(255, 211, 107, .2)', on: '#ffd36b', soft: 'rgba(255, 236, 200, .07)'}, pl: ['#c62d3a', '#1f7a4a', '#ffd36b'], js: {grn2: '#c62d3a', mint: '#ffd36b', on: '#ffd36b'}}};
const AO_PL_SETS = [['night', 'Nocny błękit', '#2a5fd6', '#7a3fd0', '#00e5ff'], ['emerald', 'Szmaragd', '#0f9f7a', '#2a6fd6', '#5dffc8'], ['sunset', 'Zachód słońca', '#e8603c', '#b03a8c', '#ffc46b'], ['rose', 'Róż', '#d6407a', '#7a3fd0', '#ff9ad5'], ['ocean', 'Ocean', '#1279b8', '#0e4d92', '#4fe3ff'], ['amber', 'Bursztyn', '#c98a14', '#c2451e', '#ffe08a']];
const AO_MY_ACC = [['blue', 'Błękit', '#2f6fd6'], ['green', 'Zieleń', '#2e8b57'], ['violet', 'Fiolet', '#6750a4'], ['coral', 'Koral', '#d0584a'], ['amber', 'Bursztyn', '#b8860b'], ['teal', 'Morski', '#00838f'], ['graphite', 'Grafit', '#5f6b7a'], ['ha', 'Z motywu HA', '']];
function aoTok(mo, dark) {   /* pelny zestaw tokenow motywu (bez akcentu wybranego przez uzytkownika) */
  const M = AO_TOK[mo] || AO_TOK.studio, B = M.base ? AO_TOK[M.base] : null;
  if (B) return Object.assign({}, B.dark, M.dark);
  return Object.assign({}, M.light || M.dark, dark && M.dark ? M.dark : {}); }
function aoTokVars(T) { const o = {}; Object.keys(T).forEach((k) => { o['--s-' + k] = T[k]; }); return o; }
const AO_TOK_ORD = ['bg', 'card', 'ink', 'mut', 'grn', 'grn2', 'mint', 'mint2', 'or', 'orl', 'bd', 'sh', 'soft', 'on'];
function aoTokBlk(sel, T, extra) { const K = AO_TOK_ORD.filter((k) => k in T).concat(Object.keys(T).filter((k) => AO_TOK_ORD.indexOf(k) < 0)); return `${sel} { ${K.map((k) => `--s-${k}: ${T[k]};`).join(' ')}${extra ? ' ' + extra : ''} }`; }
function aoTokCss(k) {   /* reguly CSS motywow z tabeli */
  if (k === 'studio') return aoTokBlk('#root.sto', AO_TOK.studio.light) + '\n' + aoTokBlk('#root.sto.sto-d', AO_TOK.studio.dark);
  if (k === 'pulse') return aoTokBlk('#root.sto.mo-pl', AO_TOK.pulse.dark, '--pl-a: #2a5fd6; --pl-b: #7a3fd0; --pl-c: #00e5ff;');
  if (k === 'xmas') return aoTokBlk('#root.sto.mo-pl.mo-xm', AO_TOK.xmas.dark, '--a: #ffd36b !important; --b: #e0414e !important; --c: #3fe07a !important;');
  return ''; }
function aoPlVars(mo, accId) {   /* zmienne akcentu motywow na bazie Pulse (ustawiane na #root) */
  if (mo === 'pulse') { const x = AO_PL_SETS.find((y) => y[0] === accId) || AO_PL_SETS[0]; return {'--pl-a': x[2], '--pl-b': x[3], '--pl-c': x[4], '--s-grn2': x[2], '--s-mint': x[4], '--s-on': x[4], '--s-grn': `color-mix(in srgb, ${x[2]} 55%, #0b1030)`}; }
  const M = AO_TOK[mo]; if (!M || !M.pl) return {}; const J = M.js || M.dark; return {'--pl-a': M.pl[0], '--pl-b': M.pl[1], '--pl-c': M.pl[2], '--s-grn2': J.grn2, '--s-mint': J.mint, '--s-on': J.on}; }
function aoHsl(c) {   /* kolor (#hex / rgb()) -> [h, s, l] */
  let r = 0, g = 0, b = 0; const m = /^#([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/i.exec(c || ''); if (m) { let x = m[1]; if (x.length === 3) x = x.split('').map((y) => y + y).join(''); r = parseInt(x.slice(0, 2), 16); g = parseInt(x.slice(2, 4), 16); b = parseInt(x.slice(4, 6), 16); } else { const q = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c || ''); if (q) { r = +q[1]; g = +q[2]; b = +q[3]; } }
  r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, sa = 0; if (mx !== mn) { const d = mx - mn; sa = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [Math.round(h), Math.round(sa * 100), Math.round(l * 100)]; }
function aoHslLum(h, s, l) { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); const v = [f(0), f(8), f(4)].map((x) => x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
function aoMyTokens(seed, dk) {   /* Material You: paleta tonalna z jednego koloru (przyblizenie M3) */
  const [h, s0] = aoHsl(seed), s = Math.max(28, Math.min(80, s0)), n = Math.min(s, 22), H = (sa, l) => `hsl(${h} ${sa}% ${l}%)`;
  let pl = 40; if (!dk) { const cl = aoHslLum(h, Math.min(s, 24), 96.5); while (pl > 20 && (cl + 0.05) / (aoHslLum(h, s, pl) + 0.05) < 3.1) pl -= 1; }
  let po = pl; if (!dk) { const cs = aoHslLum(h, Math.min(s, 22), 89.5); while (po > 18 && (cs + 0.05) / (aoHslLum(h, s, po) + 0.05) < 3.1) po -= 1; }   /* ikony cieplego akcentu: tez na polu (ciemniejszym od kafelka) */   /* akcent w trybie jasnym: min. 3:1 do kafelka (zolte i turkusowe odcienie ciemniej) */
  return dk ? {'--s-bg': `linear-gradient(160deg, ${H(n, 7)} 0%, ${H(n, 9)} 100%)`, '--s-card': H(n, 13), '--s-ink': H(Math.min(s, 20), 92), '--s-mut': H(Math.min(s, 14), 70), '--s-grn': H(Math.round(s * .6), 26), '--s-grn2': H(s, 72), '--s-mint': H(s, 80), '--s-mint2': H(Math.round(s * .6), 28), '--s-or': H(s, 80), '--s-orl': H(Math.round(s * .5), 24), '--s-bd': 'transparent', '--s-sh': 'none', '--s-soft': H(n, 18), '--s-on': H(s, 80), '--s-ori': H(s, 80), '--my-p': H(s, 80), '--my-op': H(s, 18), '--my-pc': H(Math.round(s * .6), 30), '--my-opc': H(s, 90)}
    : {'--s-bg': H(Math.min(s, 26), 92), '--s-card': H(Math.min(s, 24), 96.5), '--s-ink': H(Math.min(s, 18), 11), '--s-mut': H(Math.min(s, 12), 34), '--s-grn': H(s, 36), '--s-grn2': H(s, pl), '--s-mint': H(s, Math.min(42, pl + 2)), '--s-mint2': H(Math.round(s * .85), 87), '--s-or': H(s, pl), '--s-orl': H(Math.round(s * .85), 87), '--s-bd': 'transparent', '--s-sh': 'none', '--s-soft': H(Math.min(s, 22), 89.5), '--s-on': H(s, pl), '--s-ori': H(s, po), '--my-p': H(s, pl), '--my-op': '#fff', '--my-pc': H(Math.round(s * .85), 86), '--my-opc': H(s, 12), '--my-sc': H(Math.min(s, 22), 84)}; }

/* tryb jasny: kolory stanu dobrane pod ciemne tlo (wpisywane w styl kafelkow jako var(--tc-<kolor>, #kolor)) -> ciemniejsze, czytelne na jasnym tle */
const AO_LCOL = {'#22d3ee': '#0e7490', '#d9a521': '#8a6200', '#ff5d73': '#c22a44', '#67e8f9': '#0e7490', '#fbbf24': '#a16207', '#7be495': '#1e8a45', '#ffc24b': '#a66a00', '#8fd6ff': '#1f78b4', '#3fe0a5': '#0f8a5f', '#2fbf7e': '#17804f', '#f6a56f': '#c25e1c', '#7adbe8': '#13808f', '#f0a04b': '#b25f12', '#ffd38a': '#a8710f', '#5ec8f0': '#16759c', '#ff9f5a': '#c25e1c', '#7dd3a8': '#1d7f55', '#c4b5fd': '#6d4fd6', '#9aa5b0': '#5d6876', '#ffb340': '#a8640a', '#ffc933': '#9e7400', '#ffbf3c': '#a87000', '#e08a12': '#af6c0e', '#9aa7c7': '#5f6b8a', '#ff9aa6': '#c8384b', '#4fb8ff': '#007dd1', '#ffc18d': '#c75a00', '#e5719a': '#c2386b', '#a78bfa': '#6d4fd6', '#3fbf6f': '#1d8a4a', '#7dffd0': '#0b6b49', '#ff8a9a': '#c8384b'};
const AO_LCOL_A = ['ff5d7388', 'ffb34088', 'ffc24b66'];   /* warianty z przezroczystoscia */
function aoLcCss() { const V = Object.keys(AO_LCOL).map((k) => `--tc-${k.slice(1)}: ${AO_LCOL[k]};`).concat(AO_LCOL_A.map((k) => `--tc-${k}: ${AO_LCOL['#' + k.slice(0, 6)]}${k.slice(6)};`)); const D = Object.keys(AO_LCOL).map((k) => `--tc-${k.slice(1)}: ${k};`).concat(AO_LCOL_A.map((k) => `--tc-${k}: #${k};`));
  return `#root.sto:not(.sto-d):not(.mo-pl) { ${V.join(' ')} }\n#root.sto:not(.sto-d):not(.mo-pl):not(.mo-my) :is(.so-ban, #bnav) { ${D.join(' ')} --s-ori: var(--s-or); }`; }   /* ciemne wyspy (baner, dock): kolory jak w trybie ciemnym */
function aoTc(c) { const k = String(c || '').toLowerCase(); return AO_LCOL[k] ? `var(--tc-${k.slice(1)}, ${k})` : c; }   /* kolor z danych (np. zestaw akcentu) -> token trybu jasnego, gdy jest w tabeli */
function aoLightCss() {   /* tryb jasny: widoki pisane pod ciemne tlo (biale polprzezroczyste tla i ikony) -> tokeny trybu jasnego */
  const L = '#root.sto:not(.sto-d):not(.mo-pl)', M = '#root.sto.mo-my:not(.sto-d)';
  return [`${L} .td .tc { background: var(--s-soft); } ${L} .td .tc :is(ha-icon, ao-i) { color: var(--s-mut); }`,
    `${L} .gah :is(ha-icon, ao-i) { opacity: 1; } ${L} .gah small { opacity: 1; color: var(--s-mut); }`,
    `${L} .lk .tdb { background: var(--s-soft); }`,
    `${M} .so-thm { color: var(--my-opc); border-color: color-mix(in srgb, var(--my-opc) 25%, transparent); } ${M} .so-wh i { background: color-mix(in srgb, var(--my-opc) 8%, transparent); }`,
    `${M} #vw .row, ${M} #sh .row { background: var(--s-soft) !important; border-color: var(--s-bd) !important; }`, `${L} { --s-ghb: var(--s-soft); }`,
    /* Material You: baner w kolorze akcentu (jasny w trybie jasnym) -> domek rysowany kolorem tekstu banera */
    '#root.sto.mo-my .so-hs.ok .ln { stroke: color-mix(in srgb, var(--my-opc) 82%, transparent); } #root.sto.mo-my .so-hs:is(.w, .al) .ln { stroke: color-mix(in srgb, var(--my-opc) 55%, currentColor); } #root.sto.mo-my .so-hs .w { fill: color-mix(in srgb, var(--my-opc) 10%, transparent); stroke: color-mix(in srgb, var(--my-opc) 35%, transparent); } #root.sto.mo-my .so-hs .w.occ { fill: color-mix(in srgb, var(--my-opc) 28%, transparent); } #root.sto.mo-my .so-hs .w.lit { stroke: color-mix(in srgb, var(--my-opc) 45%, #ffcf6e); }'].join('\n'); }
const AO_ST_ACC = {'green': {'light': {'grn': '#0f3d33', 'grn2': '#1d6b56', 'mint': '#7fe0b8', 'mint2': '#d3f4e6', 'on': 'var(--tc-2fbf7e, #2fbf7e)'}, 'dark': {'grn': '#0d2a23', 'grn2': '#2a8a6c', 'mint': '#6fdcb0', 'mint2': '#1a3d33', 'on': '#4fd69a'}}, 'violet': {'light': {'grn': '#2a1d52', 'grn2': '#6a4fc2', 'mint': '#b9a6ff', 'mint2': '#e8e1ff', 'on': '#7c5cff'}, 'dark': {'grn': '#1e1640', 'grn2': '#7b62d8', 'mint': '#b3a1ff', 'mint2': '#2c2552', 'on': '#9c86ff'}}, 'coral': {'light': {'grn': '#4a1f22', 'grn2': '#c5524b', 'mint': '#ffab9a', 'mint2': '#ffe2da', 'on': '#e8604f'}, 'dark': {'grn': '#34171a', 'grn2': '#d0645b', 'mint': '#ff9f8e', 'mint2': '#47282a', 'on': '#ff7e6b'}}, 'amber': {'light': {'grn': '#3d2a0c', 'grn2': '#b37a12', 'mint': '#ffd27a', 'mint2': '#fff0cf', 'on': '#b37a12'}, 'dark': {'grn': '#2c1f0a', 'grn2': '#c9922a', 'mint': '#ffcf6e', 'mint2': '#3d3018', 'on': '#f0b840'}}, 'teal': {'light': {'grn': '#0c3440', 'grn2': '#167a8c', 'mint': 'var(--tc-7adbe8, #7adbe8)', 'mint2': '#d2f2f6', 'on': '#168d9e'}, 'dark': {'grn': '#0a2830', 'grn2': '#1f8ea0', 'mint': '#6fd6e4', 'mint2': '#163c44', 'on': '#3fc8da'}}, 'graphite': {'light': {'grn': '#1f2630', 'grn2': '#4a5868', 'mint': '#a9b8c8', 'mint2': '#e5eaf0', 'on': '#5b6b7d'}, 'dark': {'grn': '#161b22', 'grn2': '#5d6e82', 'mint': '#a8b6c6', 'mint2': '#252d38', 'on': '#8fa1b6'}}};   /* akcenty Studio (Ustawienia -> Wyglad): tryb jasny i ciemny */
function aoStAccCss() { return Object.keys(AO_ST_ACC).map((k) => `#root.sto.sto-c-${k} { ${Object.keys(AO_ST_ACC[k].light).map((t) => `--s-${t}: ${AO_ST_ACC[k].light[t]};`).join(' ')} } #root.sto.sto-d.sto-c-${k} { ${Object.keys(AO_ST_ACC[k].dark).map((t) => `--s-${t}: ${AO_ST_ACC[k].dark[t]};`).join(' ')} }`).join('\n'); }
/* wlasny motyw: baza (Studio / Material You) + akcent, tlo i kafelek dla trybu jasnego i ciemnego; tekst i odcienie dobierane z kontrola kontrastu */
const AO_OWN_DEF = {v: 1, base: 'studio', light: {acc: '#2f6fd6', bg: '#e9eef5', card: '#ffffff'}, dark: {acc: '#7cb0ff', bg: '#0f1622', card: '#1a2332'}};
function aoRgb(c) { c = String(c || '').trim(); let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c); if (m) { let x = m[1]; if (x.length === 3) x = x.split('').map((y) => y + y).join(''); return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)); }
  m = /^hsl\(\s*([\d.]+)[ ,]+([\d.]+)%[ ,]+([\d.]+)%/i.exec(c); if (m) { const h = +m[1], s = +m[2] / 100, l = +m[3] / 100, k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return [f(0), f(8), f(4)].map((v) => Math.round(v * 255)); }
  m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/i.exec(c); return m ? [+m[1], +m[2], +m[3]] : null; }
function aoHex(p) { return '#' + p.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function aoLum(c) { const p = Array.isArray(c) ? c : aoRgb(c); if (!p) return 0; const v = p.map((x) => x / 255).map((x) => x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
function aoCr(a, b) { const x = aoLum(a), y = aoLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function aoMix(a, b, t) { const p = aoRgb(a), q = aoRgb(b); return p && q ? aoHex(p.map((v, i) => v * t + q[i] * (1 - t))) : a; }   /* t = udzial a */
function aoFit(c, bg, min, dir) {   /* przyciemnia (jasne tlo) lub rozjasnia (ciemne tlo) kolor, az kontrast do tla (lub kazdego z listy tel) >= min */
  const p = aoRgb(c), B = Array.isArray(bg) ? bg : [bg], cr = (x) => Math.min(...B.map((b) => aoCr(x, b))); if (!p) return c; if (cr(p) >= min) return aoHex(p); const [h, s, l0] = aoHsl(aoHex(p)), up = dir === undefined ? aoLum(B[0]) < 0.18 : !!dir;
  for (let l = l0; l >= 0 && l <= 100; l += up ? 1 : -1) { const x = aoRgb(`hsl(${h} ${s}% ${l}%)`); if (cr(x) >= min) return aoHex(x); } return up ? '#ffffff' : '#000000'; }
function aoOwnNorm(O) {   /* sprawdza i uzupelnia konfiguracje (np. po imporcie) */
  const ok = (c) => /^#[0-9a-f]{6}$/i.test(c || ''), D = AO_OWN_DEF, r = {v: 1, base: O && O.base === 'material' ? 'material' : 'studio'};
  ['light', 'dark'].forEach((m) => { const s = (O && O[m]) || {}; r[m] = {}; ['acc', 'bg', 'card'].forEach((k) => { r[m][k] = ok(s[k]) ? s[k].toLowerCase() : D[m][k]; }); }); return r; }
function aoOwnTokens(O, dk) {   /* zmienne --s-* (i --my-* dla bazy Material You) */
  O = aoOwnNorm(O); const C = O[dk ? 'dark' : 'light'], card = C.card, light = aoLum(card) >= 0.18;
  const dkI = aoCr('#000000', card) >= aoCr('#ffffff', card), ink0 = dkI ? '#111821' : '#f2f5f9', ink = aoCr(ink0, card) >= 4.6 ? ink0 : (dkI ? '#000000' : '#ffffff');   /* kafelek w srednim odcieniu: czysta czern / biel */
  const sf0 = aoMix(ink, card, light ? 0.055 : 0.07), soft = aoCr(ink, sf0) >= 5 ? sf0 : aoMix(dkI ? '#ffffff' : '#000000', card, 0.08); let mut = ink; for (let t = 0.45; t <= 1; t += 0.02) { const x = aoMix(ink, card, t); if (aoCr(x, card) >= 4.5 && aoCr(x, soft) >= 4.5) { mut = x; break; } }
  const up = !dkI, fit = (c, b) => aoFit(c, b ? [card, b] : card, 3.1, up), acc = fit(C.acc), [h, s] = aoHsl(C.acc), S = aoTok('studio', dk);
  const V = {'--s-bg': C.bg, '--s-card': card, '--s-ink': ink, '--s-mut': mut, '--s-soft': soft, '--s-bd': aoMix(ink, card, light ? 0.08 : 0.12),
    '--s-grn': aoHex(aoRgb(`hsl(${h} ${Math.round(s * 0.65)}% ${dk ? 15 : 20}%)`)), '--s-grn2': acc, '--s-on': acc, '--s-mint2': aoMix(C.acc, card, light ? 0.16 : 0.24),
    '--s-mint': O.base === 'material' ? fit(C.acc) : aoHex(aoRgb(`hsl(${h} ${s}% 74%)`)), '--s-or': O.base === 'material' ? acc : S.or, '--s-orl': O.base === 'material' ? aoMix(C.acc, card, 0.2) : S.orl,
    '--s-ori': fit(O.base === 'material' ? acc : S.ori, soft), '--s-ok': fit(S.ok), '--s-warn': fit(S.warn), '--s-bad': fit(S.bad), '--s-info': fit(S.info), '--s-sh': O.base === 'material' ? 'none' : S.sh};
  if (O.base === 'material') { V['--s-bd'] = 'transparent'; V['--my-p'] = acc; V['--my-op'] = aoCr('#ffffff', acc) >= aoCr('#111821', acc) ? '#ffffff' : '#111821'; V['--my-pc'] = aoMix(C.acc, card, light ? 0.22 : 0.3); V['--my-opc'] = aoFit(dkI ? aoMix(C.acc, '#000000', 0.35) : aoMix(C.acc, '#ffffff', 0.3), V['--my-pc'], 4.5); V['--my-sc'] = aoMix(ink, card, 0.12); }
  return V; }
function aoOwnCheck(O, dk) {   /* pary do kontroli kontrastu w edytorze (najgorszy z: kafelek, pole) */
  const V = aoOwnTokens(O, dk), B = [V['--s-card'], V['--s-soft']], w = (c, L) => Math.min(...L.map((b) => aoCr(c, b)));
  return [['tekst', w(V['--s-ink'], B), 4.5], ['tekst pomocniczy', w(V['--s-mut'], B), 4.5], ['akcent', w(V['--s-on'], [B[0]]), 3], ['ikony ciepłe', w(V['--s-ori'], B), 3]].map((x) => ({n: x[0], cr: x[1], min: x[2]})); }

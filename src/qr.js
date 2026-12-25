/* ===== Aurora One 2.2: kafelek „Kod QR” – dowolny tekst jako kod QR =====
   Kod powstaje w przegladarce (tekst nie jest nigdzie wysylany): tryb bajtowy UTF-8, wersje 1-40, korekcja M (dlugie teksty: L). */
const AO_QR_CW = {L: [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  M: [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28]};   /* bajty korekcji na blok */
const AO_QR_NB = {L: [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  M: [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]};   /* liczba blokow */
const aoQrRaw = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };   /* moduly na dane */
const aoQrCap = (v, l) => Math.floor(aoQrRaw(v) / 8) - AO_QR_CW[l][v] * AO_QR_NB[l][v];
const aoQrMul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
function aoQr(text) {   /* -> macierz [wiersz][kolumna] = 0 | 1; null = tekst za dlugi */
  const D = [...new TextEncoder().encode(String(text))], fit = (l) => { for (let v = 1; v <= 40; v++) if (D.length * 8 + 4 + (v < 10 ? 8 : 16) <= aoQrCap(v, l) * 8) return v; return 0; };
  let lv = 'M', v = fit('M'); if (!v || v > 12) { lv = 'L'; v = fit('L'); } if (!v) return null;
  const cap = aoQrCap(v, lv) * 8, B = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) B.push((x >>> i) & 1); }; put(4, 4); put(D.length, v < 10 ? 8 : 16); D.forEach((x) => put(x, 8)); put(0, Math.min(4, cap - B.length)); while (B.length % 8) B.push(0); for (let p = 0xEC; B.length < cap; p ^= 0xEC ^ 0x11) put(p, 8);
  const W = []; for (let i = 0; i < B.length; i += 8) W.push(parseInt(B.slice(i, i + 8).join(''), 2));
  /* korekcja bledow (Reed-Solomon) i przeplot blokow */
  const nb = AO_QR_NB[lv][v], ec = AO_QR_CW[lv][v], raw = Math.floor(aoQrRaw(v) / 8), ns = nb - raw % nb, sl = Math.floor(raw / nb), G = new Array(ec).fill(0); G[ec - 1] = 1; for (let i = 0, r = 1; i < ec; i++) { for (let j = 0; j < ec; j++) { G[j] = aoQrMul(G[j], r); if (j + 1 < ec) G[j] ^= G[j + 1]; } r = aoQrMul(r, 2); }
  const BL = []; for (let i = 0, k = 0; i < nb; i++) { const d = W.slice(k, k + sl - ec + (i < ns ? 0 : 1)); k += d.length; const r = new Array(ec).fill(0); d.forEach((x) => { const f = x ^ r.shift(); r.push(0); G.forEach((c, j) => { r[j] ^= aoQrMul(c, f); }); }); BL.push([d, r]); }
  const O = []; for (let i = 0; i <= sl - ec; i++) BL.forEach((b) => { if (i < b[0].length) O.push(b[0][i]); }); for (let i = 0; i < ec; i++) BL.forEach((b) => O.push(b[1][i]));
  /* wzory stale */
  const n = 17 + 4 * v, M = Array.from({length: n}, () => new Array(n).fill(0)), F = Array.from({length: n}, () => new Array(n).fill(0)), set = (x, y, b) => { M[y][x] = b ? 1 : 0; F[y][x] = 1; };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([cx, cy]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const q = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, q !== 2 && q !== 4); } });
  const A = []; if (v > 1) { const c = Math.floor(v / 7) + 2, st = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (c * 2 - 2)) * 2; for (let i = 0, p = n - 7; i < c - 1; i++, p -= st) A.unshift(p); A.unshift(6); }
  A.forEach((y, i) => A.forEach((x, j) => { const e = A.length - 1; if ((i === 0 && j === 0) || (i === 0 && j === e) || (i === e && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
  const fmt = (m) => { const d = ((lv === 'L' ? 1 : 0) << 3) | m; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = ((d << 10) | r) ^ 0x5412, g = (i) => (b >>> i) & 1; for (let i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(n - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, g(i)); set(8, n - 8, 1); };
  fmt(0); if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const x = n - 11 + i % 3, y = Math.floor(i / 3); set(x, y, (b >>> i) & 1); set(y, x, (b >>> i) & 1); } }
  let k = 0; for (let r = n - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const x = r - j, y = ((r + 1) & 2) === 0 ? n - 1 - i : i; if (!F[y][x] && k < O.length * 8) { M[y][x] = (O[k >>> 3] >>> (7 - (k & 7))) & 1; k++; } } }
  /* maska o najmniejszej karze */
  const K = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2], mask = (m) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && K[m](x, y) === 0) M[y][x] ^= 1; };
  const pen = () => { let s = 0, dark = 0; const line = (g) => { let t = '', c = 1; for (let i = 0; i < n; i++) { t += g(i); if (i && g(i) === g(i - 1)) { c++; if (c === 5) s += 3; else if (c > 5) s++; } else c = 1; } for (let i = 0; i + 11 <= n; i++) { const q = t.substr(i, 11); if (q === '10111010000' || q === '00001011101') s += 40; } }; for (let i = 0; i < n; i++) { line((j) => M[i][j]); line((j) => M[j][i]); }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { dark += M[y][x]; if (x + 1 < n && y + 1 < n && M[y][x] === M[y][x + 1] && M[y][x] === M[y + 1][x] && M[y][x] === M[y + 1][x + 1]) s += 3; } return s + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10; };
  let best = 0, bs = Infinity; for (let m = 0; m < 8; m++) { mask(m); fmt(m); const s = pen(); if (s < bs) { bs = s; best = m; } mask(m); } mask(best); fmt(best); return M;
}
const AO_QR_CSS = `.so-k.st-qr { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 10px !important; min-height: 0; overflow: hidden; }
.st-qr svg { flex: 1 1 0; min-height: 0; width: 100%; display: block; } .st-qr b { flex: none; max-width: 100%; font-size: 14px; font-weight: 600; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#root.sto-m .st-qr svg { min-height: 120px; }`;

Object.assign(AuroraOneCard.prototype, {
  _aQrTile(p) {
    const R = this.shadowRoot; if (R && !R.getElementById('aoqrcss')) { const s = document.createElement('style'); s.id = 'aoqrcss'; s.textContent = AO_QR_CSS; R.appendChild(s); }
    const t = String(p.x == null ? '' : p.x); if (!t.trim()) return '<div class="so-k so-em">Wpisz tekst kodu QR w edytorze</div>';
    const C = this._qrC = this._qrC || {}; if (C[t] === undefined) { const M = aoQr(t); if (!M) C[t] = ''; else { const n = M.length + 8; let d = ''; M.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x]) { let w = 1; while (r[x + w]) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`; x += w; } }); C[t] = `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="Kod QR" shape-rendering="crispEdges"><rect width="${n}" height="${n}" rx="2" fill="#fff" shape-rendering="auto"></rect><path d="${d}" fill="#000"></path></svg>`; } }
    if (!C[t]) return '<div class="so-k so-em">Tekst jest za długi na kod QR</div>'; return `<div class="so-k st-qr">${C[t]}${p.n ? `<b>${esc(p.n)}</b>` : ''}</div>`; }   /* zawsze czarny na bialym polu z marginesem - czytelny takze w ciemnych motywach */
});

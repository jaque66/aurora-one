/* Aurora One – audyt czytelnosci kafelkow (uruchamiany w przegladarce na dashboardzie testowym przez tools/audit.py).
   Rysuje kazdy typ kafelka w rozmiarze minimalnym i 1,5x wiekszym (uklad tymczasowy w pamieci, nic nie zapisuje)
   i sprawdza: elementy wychodzace poza kafelek, twardo uciety tekst (bez wielokropka) oraz nakladajace sie elementy. */
(function (W, DEV, LIST, REPORT) {
  const fd = (r, t) => { const x = r.querySelector(t); if (x) return x; for (const e of r.querySelectorAll('*')) { if (e.shadowRoot) { const y = fd(e.shadowRoot, t); if (y) return y; } } return null; };
  const c = fd(W.document, 'aurora-one-card-dev') || fd(W.document, 'aurora-one-card');   /* -dev: wersja testowa (AO_DEV=1) */ if (!c) { REPORT(['BRAK KARTY']); return; }
  const ph = DEV === 'phone', cols = ph ? 8 : 48, out = [];
  const vis = (el) => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return false; const b = el.getBoundingClientRect(); return b.width > 1 && b.height > 1; };
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  const lbl = (el) => (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + (ownText(el) ? ' "' + el.textContent.trim().slice(0, 18) + '"' : ''));
  const inScroll = (el, tile) => { let e = el.parentElement; while (e && e !== tile) { const cs = getComputedStyle(e); if ((/auto|scroll/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 2) || (/auto|scroll/.test(cs.overflowX) && e.scrollWidth > e.clientWidth + 2) || cs.animationName !== 'none' && /mq|marq|scroll/i.test(cs.animationName + ' ' + e.className)) return true; e = e.parentElement; } return false; };   /* przewijane listy i paski przesuwajace sie - tresc poza widokiem celowo */
  const bx = (el) => { const b = el.getBoundingClientRect(), m = el.parentElement && el.parentElement.closest('.st-mq'); if (!m) return b; const r = m.getBoundingClientRect(); return {left: Math.max(b.left, r.left), right: Math.min(b.right, r.right), top: Math.max(b.top, r.top), bottom: Math.min(b.bottom, r.bottom)}; };   /* napis przewijany: liczy sie tylko widoczna czesc */
  const clipped = (el, tile) => { const b = el.getBoundingClientRect(); let e = el.parentElement; while (e && e !== tile) { const cs = getComputedStyle(e); if (/hidden|clip/.test(cs.overflowX + cs.overflowY)) { const r = e.getBoundingClientRect(); if (b.top >= r.bottom - 1 || b.bottom <= r.top + 1 || b.left >= r.right - 1 || b.right <= r.left + 1) return true; } e = e.parentElement; } return false; };   /* calkiem schowany przez pojemnik (celowo) */
  const audit = (tile, name) => {
    const T = tile.getBoundingClientRect(), all = [...tile.querySelectorAll('*')].filter((el) => !el.closest('.st-f') && !el.closest('.wfx') && !el.closest('.aosv') && vis(el));
    const leaf = all.filter((el) => (ownText(el) || /^(BUTTON|HA-ICON|INPUT|SELECT)$/.test(el.tagName)) && !inScroll(el, tile) && !clipped(el, tile));
    const P = [];
    leaf.forEach((el) => { const b = bx(el), d = Math.max(T.left - b.left, b.right - T.right, T.top - b.top, b.bottom - T.bottom); if (d > 3) P.push('poza kafelkiem ' + Math.round(d) + 'px: ' + lbl(el)); });
    all.filter(ownText).forEach((el) => { const cs = getComputedStyle(el); if (el.scrollWidth > el.clientWidth + 2 && cs.textOverflow !== 'ellipsis' && /hidden|clip/.test(cs.overflowX) && !el.closest('.st-mq')) P.push('ucięty tekst: ' + lbl(el)); });
    const L2 = leaf.filter((el) => !leaf.some((o) => o !== el && el.contains(o) && o.tagName !== 'HA-ICON'));
    for (let i = 0; i < L2.length; i++) for (let j = i + 1; j < L2.length; j++) { const a = L2[i], b = L2[j]; if (a.contains(b) || b.contains(a)) continue; const A = bx(a), B = bx(b), ix = Math.min(A.right, B.right) - Math.max(A.left, B.left), iy = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top); if (ix > 3 && iy > 3 && ix * iy > 30) P.push('nakłada się: ' + lbl(a) + ' × ' + lbl(b)); }
    if (P.length) out.push(name + ' → ' + [...new Set(P)].slice(0, 6).join(' | '));
  };
  const batches = []; const per = ph ? 6 : 8; for (let i = 0; i < LIST.length; i += per) batches.push(LIST.slice(i, i + per));
  const run = (bi) => {
    if (bi >= batches.length) { REPORT(out.length ? out : ['OK – brak problemów']); return; }
    const tiles = {}, pos = {}; let x = 0, y = 0, rowH = 0;
    batches[bi].forEach((it, k) => { const [key, t, p, mult] = it, T = {t, p: p || {}}; const mu = c._aMinU(T, DEV), w = Math.min(cols, Math.round(mu[0] * (mult || 1))), h = Math.round(mu[1] * (mult || 1)); if (x + w > cols) { x = 0; y += rowH; rowH = 0; } const id = 'a' + k; tiles[id] = Object.assign(T, {__k: key}); pos[id] = {x, y, w, h}; x += w; rowH = Math.max(rowH, h); });
    const L = ph ? {cols: 8, rh: 16, pos} : {cols: 48, rows: Math.max(32, y + rowH), pos};
    c._lyOv = {v: 2, studio: {tiles, tablet: L, desktop: L, phone: ph ? L : {cols: 8, rh: 16, pos: {}}}}; c._pg.bento = null; c._pRender();
    setTimeout(() => { Object.keys(tiles).forEach((id) => { const el = c.shadowRoot.querySelector('.st[data-tid="' + id + '"]'); if (el) audit(el, tiles[id].__k + ' ' + pos[id].w + '×' + pos[id].h); else out.push(tiles[id].__k + ' → nie narysowany'); }); run(bi + 1); }, 1800);
  };
  run(0);
})

/* Aurora One – przeglad jasnego motywu: widoki, kafelki i okna. Uruchamiany przez tools/light_audit.py.
   Dla kazdego scenariusza zglasza: T = tekst / ikona o slabym kontrascie wzgledem jasnego tla,
   G = "duch": tlo albo obramowanie w polprzezroczystej bieli (na jasnym tle niewidoczne). Zaglada do srodka osadzonych kart. */
(function (W, c, STEPS, MOTIF, LOG) {
  const parse = (s) => { const m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return {r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1}; };
  const lum = (q) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(q.r) + .7152 * f(q.g) + .0722 * f(q.b); };
  const up = (e) => e.parentElement || (e.getRootNode && e.getRootNode().host) || null;
  const bgCol = (el) => { let e = el; while (e && e.nodeType === 1) { const q = parse(getComputedStyle(e).backgroundColor); if (q && q.a > .5) return q; e = up(e); } return {r: 245, g: 247, b: 250, a: 1}; };
  const vis = (el) => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const b = el.getBoundingClientRect(); return b.width > 2 && b.height > 2 && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth; };
  const opa = (el) => { let o = 1, e = el; while (e && e.nodeType === 1) { o *= +getComputedStyle(e).opacity; e = up(e); } return o; };
  const all = (r) => { const L = []; const walk = (n) => { for (const e of n.querySelectorAll('*')) { L.push(e); if (e.shadowRoot) walk(e.shadowRoot); } }; walk(r); return L; };
  const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  const name = (el) => { const cl = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''; const p = up(el), pc = p && typeof p.className === 'string' ? p.className.trim().split(/\s+/)[0] : ''; if (W.__aoPath) { const P = []; let e = up(el); while (e && P.length < 5) { const c = typeof e.className === 'string' ? e.className.trim().split(/\s+/).filter((x) => !/^cq/.test(x)).slice(0, 2).join('.') : ''; if (c || e.id) P.push((e.id ? '#' + e.id : '') + (c ? '.' + c : '')); e = up(e); } return el.tagName.toLowerCase() + (cl ? '.' + cl : '') + ' < ' + P.join(' < '); }   /* sciezka (AO_PATH=1) */
    return el.tagName.toLowerCase() + (cl ? '.' + cl : '') + (pc ? ' < ' + pc : ''); };
  const audit = (root) => { const O = {}, add = (k, cr, tx) => { const o = O[k] = O[k] || {n: 0, cr: 99, tx: ''}; o.n++; if (cr < o.cr) { o.cr = cr; o.tx = tx; } };
    all(root).forEach((el) => { if (!vis(el) || opa(el) < .15) return; const cs = getComputedStyle(el), bg = bgCol(up(el) || el);
      if (own(el) || el.tagName === 'HA-ICON') { const col = parse(cs.color); if (!col) return; const o = opa(el), base = bgCol(el); if (lum(base) < .3) return; const a = col.a * o, mix = {r: col.r * a + base.r * (1 - a), g: col.g * a + base.g * (1 - a), b: col.b * a + base.b * (1 - a)}, l1 = lum(mix), l2 = lum(base), cr = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05); if (cr < (el.tagName === 'HA-ICON' ? 2.3 : 3)) add('T ' + name(el), cr, ((el.textContent || el.getAttribute('icon') || '').trim().slice(0, 22)) + ' ' + cs.color + (W.__aoPath ? ' na rgb(' + [base.r, base.g, base.b].map(Math.round).join(', ') + ')' : '')); }
      const b = el.getBoundingClientRect(); if (b.width > 28 && b.height > 18 && lum(bg) > .6) { const q = parse(cs.backgroundColor), bc = parse(cs.borderTopColor), bw = parseFloat(cs.borderTopWidth); if (q && q.a > .02 && q.a < .6 && q.r > 230 && q.g > 230 && q.b > 230 && !(bw > 0 && bc && lum(bc) < .7)) add('G ' + name(el), 0, 'tło ' + cs.backgroundColor); }
    });
    return Object.entries(O).sort((a, b) => a[1].cr - b[1].cr).slice(0, 14).map(([k, o]) => (k[0] === 'T' ? o.cr.toFixed(1) + ' ' : '') + k + ' ×' + o.n + ' "' + o.tx + '"'); };
  const R = () => c.shadowRoot;
  let i = 0; const next = () => { if (i >= STEPS.length) { LOG('KONIEC', []); return; } const [nm, js, wait] = STEPS[i++]; try { (new Function('c', 'W', js))(c, W); } catch (e) { LOG(nm, ['BŁĄD kroku: ' + e.message]); setTimeout(next, 300); return; } setTimeout(() => { let res; try { res = audit(R()); } catch (e) { res = ['BŁĄD audytu: ' + e.message]; } LOG(nm, res); next(); }, wait || 2600); };
  next();
})

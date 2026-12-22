/* Profil rysowania ekranu glownego (etap 1 planu 2.0): czas JS wybranych metod karty vs czas do klatki (styl + uklad + malowanie).
   Uruchamia tools/profile.py. */
(async function (W, c, LOG) {
  const P = W.performance, M = ['_pRender', '_pBento', '_pStoHtml', '_pStoGrid', '_pStoT', '_issues', '_issues0', '_nowItems', '_aRoomS', '_pSchool', '_pClock', '_aLightFix', '_pApplyLayout', '_pSky', '_aSvFxSet', '_pTdLists', '_roomsL', '_pVacs', '_aRoomFit', '_pFit', '_aPatch', '_pStoNav', '_pDockIds', '_pMarq', '_aIcm', '_aTE', '_pStoCfg', '_aRsInfo', '_aRsMon', '_pEvRefresh'];
  const T = {}, N = {}, proto = Object.getPrototypeOf(c);
  const findOwner = (k) => { let o = c; while (o && !Object.prototype.hasOwnProperty.call(o, k)) o = Object.getPrototypeOf(o); return o; };
  const orig = {};
  M.forEach((k) => { const o = findOwner(k); if (!o || typeof o[k] !== 'function') return; orig[k] = [o, o[k]]; const f = o[k]; o[k] = function (...a) { const t0 = P.now(); try { return f.apply(this, a); } finally { T[k] = (T[k] || 0) + P.now() - t0; N[k] = (N[k] || 0) + 1; } }; });
  const raf2 = () => new Promise((r) => W.requestAnimationFrame(() => W.requestAnimationFrame(r)));
  const runs = 5, js = [], frame = [], sty = [];
  for (let i = 0; i < runs; i++) {
    c._pg.bento = null; const t0 = P.now(); c._pRender(); const t1 = P.now();
    const rt = c.shadowRoot.getElementById('root'); void rt.offsetHeight; const t2 = P.now();   /* wymuszone przeliczenie stylu i ukladu */
    await raf2(); const t3 = P.now(); js.push(t1 - t0); sty.push(t2 - t1); frame.push(t3 - t0); await new Promise((r) => setTimeout(r, 200));
  }
  Object.keys(orig).forEach((k) => { orig[k][0][k] = orig[k][1]; });
  const avg = (L) => Math.round(L.reduce((a, b) => a + b, 0) / L.length);
  const top = Object.keys(T).map((k) => [k, Math.round(T[k] / runs), Math.round(N[k] / runs)]).sort((a, b) => b[1] - a[1]).slice(0, 14);
  let rules = 0; try { c.shadowRoot.querySelectorAll('style').forEach((s) => { rules += (s.sheet && s.sheet.cssRules ? s.sheet.cssRules.length : 0); }); } catch (e) { rules = -1; }
  LOG({js_ms: avg(js), style_layout_ms: avg(sty), frame_ms: avg(frame), dom: c.shadowRoot.querySelectorAll('*').length, css_rules: rules, top});
})

/* ===== Aurora One 2.1: tlo z grafika =====
   Obraz pod kafelkami: gotowe grafiki (SVG rysowane w kodzie - bez plikow), obraz wgrany z urzadzenia albo z Multimediow HA.
   Wgrywany obraz jest zmniejszany w przegladarce (najdluzszy bok 1920 px, WebP) i zapisywany w integracji (aurora_one/bg/*).
   Ustawienia na urzadzeniu (localStorage aone_bg, jak motyw; z "Moj wyglad na wszystkich urzadzeniach" - na koncie):
     {src: 'builtin:<id>' | '/aurora_one_bg/<plik>', dim: 0-80 (%), blur: 0-24 (px), op: 60-100 (% krycia kafelkow), fit: 'cover' | 'contain', pos: 'center' | 'top' | 'bottom'}
   Wgrywanie i usuwanie obrazow (galeria wspolna) - administrator. Wydajnosc: obraz i jego rozmycie sa statyczna warstwa (rysowana raz);
   w trybie oszczednym kafelki bez efektu szkla (bez backdrop-filter). */
const AO_BG_DEF = {src: '', dim: 35, blur: 0, op: 86, fit: 'cover', pos: 'center'};
function aoBgStars(n, w, h, seed) { let s = seed, o = ''; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; for (let i = 0; i < n; i++) o += `<circle cx="${Math.round(r() * w)}" cy="${Math.round(r() * h)}" r="${(r() * 1.6 + .4).toFixed(1)}" fill="#fff" opacity="${(r() * .6 + .25).toFixed(2)}"/>`; return o; }
function aoBgTrees(n, y0, h0, col, seed) { let s = seed, o = ''; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; for (let i = 0; i < n; i++) { const x = Math.round(i * (1920 / n) + r() * 40), h = Math.round(h0 * (.7 + r() * .6)), w = Math.round(h * .42), y = y0 + Math.round(r() * 30); o += `<path d="M${x} ${y - h}L${x + w / 2} ${y}H${x - w / 2}Z" fill="${col}"/><path d="M${x} ${y - h}L${x + w * .18} ${y - h * .62}H${x - w * .18}Z" fill="#eef4ff" opacity=".85"/>`; } return o; }
const AO_BG_BUILTIN = [
  ['zorza', 'Zorza', () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a1c"/><stop offset="1" stop-color="#0b1a33"/></linearGradient><filter id="b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="60"/></filter></defs><rect width="1920" height="1080" fill="url(#g)"/>${aoBgStars(140, 1920, 700, 7)}<g filter="url(#b)" opacity=".8"><path d="M-100 520C300 300 700 640 1100 380S1700 260 2020 420L2020 560C1700 420 1400 560 1100 520S400 520-100 680Z" fill="#2de0a6"/><path d="M-100 380C400 200 800 460 1250 260S1800 200 2020 260L2020 360C1700 300 1400 420 1200 400S500 360-100 520Z" fill="#7c5cff" opacity=".7"/><path d="M200 640C600 520 1000 700 1500 560S1900 520 2020 600L2020 700C1700 640 1300 720 1000 700S500 680 200 760Z" fill="#26a8ff" opacity=".55"/></g><path d="M0 900L240 820L420 870L640 790L880 860L1120 800L1360 870L1600 810L1920 880V1080H0Z" fill="#050b18"/></svg>`],
  ['gory', 'Góry nocą', () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset=".6" stop-color="#26315e"/><stop offset="1" stop-color="#4b4a7a"/></linearGradient><radialGradient id="m" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".25" stop-color="#fff3c4" stop-opacity=".6"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#g)"/>${aoBgStars(180, 1920, 650, 3)}<circle cx="1460" cy="230" r="160" fill="url(#m)"/><circle cx="1460" cy="230" r="46" fill="#fffbe6"/><path d="M0 640L260 420L420 540L700 300L980 560L1200 420L1480 600L1700 450L1920 560V1080H0Z" fill="#323a6b"/><path d="M700 300L780 370L740 380L800 430L700 400L620 380Z" fill="#c9d3f0" opacity=".55"/><path d="M0 760L300 560L560 720L820 580L1080 740L1360 600L1640 760L1920 640V1080H0Z" fill="#232a52"/><path d="M0 880L360 760L700 860L1040 760L1380 880L1700 790L1920 850V1080H0Z" fill="#151a38"/></svg>`],
  ['las', 'Zimowy las', () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a4e"/><stop offset=".55" stop-color="#53689a"/><stop offset="1" stop-color="#a9b8d8"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#g)"/>${aoBgStars(60, 1920, 420, 11)}<path d="M0 760C400 680 800 780 1200 700S1800 680 1920 720V1080H0Z" fill="#c8d4ec"/>${aoBgTrees(26, 760, 200, '#3a4d74', 5)}<path d="M0 860C500 800 900 900 1400 820S1800 820 1920 840V1080H0Z" fill="#dfe8f7"/>${aoBgTrees(16, 880, 300, '#22314f', 9)}<path d="M0 960C600 920 1200 1000 1920 940V1080H0Z" fill="#f2f6fd"/>${aoBgStars(120, 1920, 1080, 21).replace(/#fff/g, '#ffffff')}</svg>`],
  ['swit', 'Świt', () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2f6b"/><stop offset=".45" stop-color="#c76b8f"/><stop offset=".75" stop-color="#f6a970"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient><radialGradient id="s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d6"/><stop offset=".3" stop-color="#ffd38a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#g)"/><circle cx="960" cy="760" r="320" fill="url(#s)"/><circle cx="960" cy="760" r="90" fill="#fff1cf"/><path d="M0 760C300 690 600 740 900 700S1500 640 1920 720V1080H0Z" fill="#9c5a7a" opacity=".85"/><path d="M0 850C400 780 800 860 1200 800S1700 790 1920 830V1080H0Z" fill="#6e3f66"/><path d="M0 950C500 900 1000 970 1500 920S1800 920 1920 940V1080H0Z" fill="#432a4f"/></svg>`],
  ['fale', 'Ocean', () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#03243a"/><stop offset=".5" stop-color="#065a6e"/><stop offset="1" stop-color="#0a8a8a"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#g)"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0 ${300 + i * 130}C320 ${240 + i * 130} 640 ${360 + i * 130} 960 ${300 + i * 130}S1600 ${240 + i * 130} 1920 ${300 + i * 130}V1080H0Z" fill="#7ff0e0" opacity="${(.05 + i * .025).toFixed(3)}"/>`).join('')}</svg>`],
];
function aoBgUrl(src) {   /* adres obrazu do CSS (gotowe grafiki jako data: SVG) */
  if (!src) return ''; const b = /^builtin:(.+)$/.exec(src); if (b) { const x = AO_BG_BUILTIN.find((y) => y[0] === b[1]); return x ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(x[2]()) : ''; }
  return /^\/aurora_one_bg\/[0-9a-f]{16}\.(webp|jpeg|png)$/.test(src) || /^https:\/\//.test(src) ? src : ''; }
function aoBgNorm(B) { const o = Object.assign({}, AO_BG_DEF, B && typeof B === 'object' ? B : {}), cl = (v, a, b, d) => { v = +v; return isNaN(v) ? d : Math.max(a, Math.min(b, Math.round(v))); };
  return {src: typeof o.src === 'string' ? o.src : '', dim: cl(o.dim, 0, 80, 35), blur: cl(o.blur, 0, 24, 0), op: cl(o.op, 60, 100, 86), fit: o.fit === 'contain' ? 'contain' : 'cover', pos: ['top', 'bottom'].indexOf(o.pos) >= 0 ? o.pos : 'center'}; }
const AO_BG_CSS = `#root.aobg { isolation: isolate; }
#aobg { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; display: none; }
#root.aobg #aobg { display: block; }
#aobg i { position: absolute; inset: calc(var(--aobg-b, 0px) * -2); background: var(--aobg-img) var(--aobg-pos, center) / var(--aobg-fit, cover) no-repeat; filter: blur(var(--aobg-b, 0px)); }
#root.aobg-ct #aobg { background: var(--aobg-pad, #000); }
#aobg::after { content: ''; position: absolute; inset: 0; background: var(--aobg-dim, transparent); }
#root.aobg #sky, #root.aobg .aur, #root.aobg #fx { display: none !important; }
#root.sto.aobg.aobg.aobg.aobg.aobg #bento, #root.sto.aobg.aobg.aobg.aobg.aobg #vw { background: transparent !important; }
#root.aobg { --aobg-c: var(--s-card); }
#root.sto.aobg #bento, #root.sto.aobg #vw { --s-card: color-mix(in srgb, var(--aobg-c) var(--aobg-op, 86%), transparent); }
#root.sto.aobg .vtmenu, #root.sto.aobg .so-pop { --s-card: var(--aobg-c); }   /* menu naglowka i okienka: pelny kolor (krycie dotyczy tylko kafelkow) */
#root.sto.aobg #vw #radiohost { border-radius: 24px; overflow: hidden; background: var(--s-card); border: 1px solid var(--s-bd); box-shadow: var(--s-sh); }   /* Radio z tlem: na kafelku */
#root.sto.aobg #vw #radiohost radio-pl-card { --card-background-color: transparent; --ha-card-background: transparent; }
#root.sto.aobg #vw #tvhost { margin: 0 !important; border-radius: 24px; overflow: hidden; background: var(--s-card); border: 1px solid var(--s-bd); box-shadow: var(--s-sh); }   /* Program TV z tlem: lista na kafelku (czytelnosc) */
#root.sto.aobg #vw #tvhost tv-guide { --card-background-color: transparent; --tvg-sec-bg: var(--aobg-c); }
#root.sto.sto-m.aobg #vw #tvhost { border-bottom: 0; border-radius: 24px 24px 0 0; }
#root.sto.aobg:not(.lite) #vw #radiohost,
#root.sto.aobg:not(.lite) #vw #tvhost,
#root.sto.aobg:not(.lite) .so-k, #root.sto.aobg:not(.lite) #vw .vc { -webkit-backdrop-filter: blur(14px) saturate(1.2); backdrop-filter: blur(14px) saturate(1.2); }
.aobg-g { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; margin: 4px 0 10px; }
.aobg-g > div { position: relative; }
.aobg-g button.aobg-t { position: relative; width: 100%; aspect-ratio: 16 / 10; border-radius: 12px; border: 2px solid transparent; background: center / cover no-repeat, var(--s-soft, rgba(127,127,127,.15)); color: inherit; font: inherit; font-size: 11px; display: flex; align-items: flex-end; justify-content: flex-start; padding: 0; overflow: hidden; cursor: pointer; }
.aobg-g button.aobg-t span { width: 100%; padding: 3px 6px; background: linear-gradient(transparent, rgba(0,0,0,.55)); color: #fff; text-align: left; }
.aobg-g button.aobg-t.on { border-color: var(--s-grn2, var(--a, #6aa7ff)); box-shadow: 0 0 0 2px var(--s-grn2, var(--a, #6aa7ff)); }
.aobg-g button.aobg-t.on::after { content: '✓'; position: absolute; top: 5px; left: 7px; width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 700; background: var(--s-grn2, var(--a, #6aa7ff)); color: #fff; }
.aobg-g button.aobg-t.none { align-items: center; justify-content: center; }
.aobg-g button.aobg-t.none span { background: none; color: inherit; text-align: center; }
.aobg-g .aobg-x { position: absolute; top: 4px; right: 4px; width: 24px; height: 24px; border-radius: 50%; border: 0; display: grid; place-items: center; background: rgba(0,0,0,.55); color: #fff; cursor: pointer; padding: 0; }
.aobg-g .aobg-x :is(ha-icon, ao-i) { --mdc-icon-size: 15px; }
.aobg-s { display: grid; grid-template-columns: 1fr; gap: 10px; margin: 6px 0; }
.aobg-s label { display: grid; grid-template-columns: 150px 1fr 48px; align-items: center; gap: 10px; font-size: 13px; }
.aobg-s label b { font-weight: 500; text-align: right; font-variant-numeric: tabular-nums; }
.aobg-s input[type=range] { width: 100%; accent-color: var(--s-grn, var(--a, #6aa7ff)); }
.aobg-b { display: flex; flex-wrap: wrap; gap: 8px; margin: 4px 0 8px; }
.aobg-b .row { flex: 1 1 200px; }
.aobg-m { margin: 6px 0 10px; padding: 8px; border-radius: 14px; background: var(--s-soft, rgba(127,127,127,.12)); }
.aobg-m .aobg-mh { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 13px; }
.aobg-m .aobg-mh b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aobg-m .aobg-mh button { border: 0; background: none; color: inherit; cursor: pointer; padding: 4px; display: grid; place-items: center; }
.aobg-m .aobg-ml { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 6px; max-height: 320px; overflow: auto; }
.aobg-m .aobg-ml button { border: 0; border-radius: 10px; background: rgba(127,127,127,.14) center / cover no-repeat; color: inherit; font: inherit; font-size: 12px; min-height: 64px; padding: 6px; display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-end; gap: 4px; text-align: left; cursor: pointer; overflow: hidden; }
.aobg-m .aobg-ml button.img span { background: rgba(0,0,0,.55); color: #fff; border-radius: 6px; padding: 1px 5px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aobg-m .aobg-ml button span { overflow-wrap: anywhere; }
@media (max-width: 600px) { .aobg-s label { grid-template-columns: 1fr 48px; } .aobg-s label span { grid-column: 1 / -1; } }`;

Object.assign(AuroraOneCard.prototype, {
  _aBg() { let B = null; try { B = JSON.parse(localStorage.getItem('aone_bg') || 'null'); } catch (e) { B = null; } return aoBgNorm(B); },   /* tlo tego urzadzenia */
  _aBgApply(rt) {   /* warstwa tla na #root (wywolywane z _aApplyMotif) */
    if (!rt || this._aSaverC) return; const R = this.shadowRoot; if (!R.getElementById('aobgcss')) { const st = document.createElement('style'); st.id = 'aobgcss'; st.textContent = AO_BG_CSS; R.appendChild(st); }
    const B = this._aBg(), url = aoBgUrl(B.src); rt.classList.toggle('aobg', !!url); rt.classList.toggle('aobg-ct', !!url && B.fit === 'contain');
    if (!url) { rt.style.removeProperty('--aobg-img'); this._aBgCss = ''; return; }
    let L = rt.querySelector(':scope > #aobg'); if (!L) { L = document.createElement('div'); L.id = 'aobg'; L.innerHTML = '<i></i>'; rt.insertBefore(L, rt.firstChild); }
    const dk = this._aMotif() === 'pulse' || this._aMotif() === 'winter' || this._aMotif() === 'xmas' || this._pStoDark(), css = 'url("' + url.replace(/"/g, '%22') + '")';
    if (this._aBgCss !== css) { this._aBgCss = css; rt.style.setProperty('--aobg-img', css); }
    rt.style.setProperty('--aobg-b', B.blur + 'px'); rt.style.setProperty('--aobg-fit', B.fit); rt.style.setProperty('--aobg-pos', B.pos === 'top' ? 'center top' : B.pos === 'bottom' ? 'center bottom' : 'center');
    rt.style.setProperty('--aobg-dim', dk ? `rgba(0, 0, 0, ${B.dim / 100})` : `rgba(255, 255, 255, ${B.dim / 100})`); rt.style.setProperty('--aobg-op', (this._liteU && this._liteU() ? Math.max(B.op, 92) : B.op) + '%'); rt.style.setProperty('--aobg-pad', dk ? '#05080f' : '#e9eef5'); },
  _aBgAdm() { return !!(this._hass && (this._hass.user || {}).is_admin); },   /* wgrywanie / usuwanie obrazow w galerii */
  _aBgList(force) {   /* obrazy wgrane do integracji */
    if (!this._hass || (this._aBgLp && !force)) return; this._aBgLp = 1;
    this._hass.callWS({type: 'aurora_one/bg/list'}).then((r) => { this._aBgL = Array.isArray(r) ? r : []; this._aBgNo = false; if (this._vw && this._vw.k === 'ustawienia') this._pVRender(true); }).catch(() => { this._aBgL = []; this._aBgNo = true; if (this._vw && this._vw.k === 'ustawienia') this._pVRender(true); }); },
  _aBgSave(B, msg) {   /* zapis na tym urzadzeniu (+ konto, gdy wlaczony "Moj wyglad na wszystkich urzadzeniach") */
    const N = aoBgNorm(B); try { if (N.src) localStorage.setItem('aone_bg', JSON.stringify(N)); else localStorage.removeItem('aone_bg'); } catch (e) { this._pToast(aoT('Nie udało się zapisać tła')); return Promise.resolve(false); }
    this._aApplyMotif(this.shadowRoot.getElementById('root')); if (msg) this._pToast(aoT(msg)); if (this._vw && this._vw.k === 'ustawienia') this._pVRender(true); setTimeout(() => this._aLookPush(), 0); return Promise.resolve(true); },
  _aBgPrep(blob) {   /* zmniejszenie obrazu w przegladarce: najdluzszy bok 1920 px, WebP (albo JPEG) -> base64 */
    return createImageBitmap(blob).then((bm) => { const k = Math.min(1, 1920 / Math.max(bm.width, bm.height)), w = Math.max(1, Math.round(bm.width * k)), h = Math.max(1, Math.round(bm.height * k)), cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(bm, 0, 0, w, h); if (bm.close) bm.close();
      const tb = (t, q) => new Promise((res) => cv.toBlob(res, t, q)); return tb('image/webp', .82).then((o) => o && o.type === 'image/webp' ? [o, 'webp'] : tb('image/jpeg', .85).then((j) => [j, 'jpeg'])); })
      .then((x) => new Promise((res, rej) => { if (!x[0]) { rej(new Error('canvas')); return; } const fr = new FileReader(); fr.onload = () => res({data: String(fr.result).split(',')[1], ext: x[1], size: x[0].size}); fr.onerror = () => rej(fr.error); fr.readAsDataURL(x[0]); })); },
  _aBgUpload(blob) {   /* obraz -> integracja -> ustaw jako tlo */
    if (!this._aBgAdm()) { this._pToast(aoT('Obrazy wgrywa administrator')); return; } this._aBgBusy = aoT('Przygotowuję obraz…'); this._pVRender(true);
    this._aBgPrep(blob).then((p) => { this._aBgBusy = aoT('Wysyłam obraz…'); this._pVRender(true); return this._hass.callWS({type: 'aurora_one/bg/upload', data: p.data, ext: p.ext}); })
      .then((r) => { this._aBgBusy = ''; this._aBgM = null; this._aBgList(true); return this._aBgSave(Object.assign(this._aBg(), {src: r.url}), 'Ustawiono tło'); })
      .catch((e) => { this._aBgBusy = ''; this._pToast(aoT('Nie udało się wgrać obrazu') + ': ' + ((e && e.message) || e)); this._pVRender(true); }); },
  _aBgMedia(id) {   /* przegladanie Multimediow HA (tylko foldery i obrazy) */
    const M = this._aBgM = {id: id || 'media-source://media_source', busy: 1, items: (this._aBgM && this._aBgM.items) || [], title: (this._aBgM && this._aBgM.title) || '', up: (this._aBgM && this._aBgM.up) || []}; this._pVRender(true);
    this._hass.callWS({type: 'media_source/browse_media', media_content_id: M.id}).then((r) => { if (this._aBgM !== M) return; M.busy = 0; M.title = r.title || aoT('Multimedia'); M.items = (r.children || []).filter((x) => x.can_expand || /^image\//.test(x.media_content_type || '') || x.media_class === 'image'); this._pVRender(true); })
      .catch((e) => { if (this._aBgM !== M) return; M.busy = 0; M.err = (e && e.message) || String(e); this._pVRender(true); }); },
  _aBgMediaPick(id) { if (!this._aBgAdm()) return; this._aBgBusy = aoT('Pobieram obraz…'); this._pVRender(true);
    this._hass.callWS({type: 'media_source/resolve_media', media_content_id: id}).then((r) => fetch(this._hass.hassUrl ? this._hass.hassUrl(r.url) : r.url)).then((x) => { if (!x.ok) throw new Error('HTTP ' + x.status); return x.blob(); })
      .then((b) => this._aBgUpload(b)).catch((e) => { this._aBgBusy = ''; this._pToast(aoT('Nie udało się pobrać obrazu') + ': ' + ((e && e.message) || e)); this._pVRender(true); }); },
  _aBgAct(a, b) {
    const B = this._aBg();
    if (a === 'aobgsel') { this._aBgSave(Object.assign(B, {src: b.dataset.v || ''}), b.dataset.v ? 'Ustawiono tło' : 'Wyłączono tło'); return; }
    if (a === 'aobgfit' || a === 'aobgpos') { B[a === 'aobgfit' ? 'fit' : 'pos'] = b.dataset.v; this._aBgSave(B); return; }
    if (a === 'aobgup') { const inp = this.shadowRoot.getElementById('aobgf'); if (inp) inp.click(); return; }
    if (a === 'aobgmed') { if (this._aBgM) { this._aBgM = null; this._pVRender(true); } else this._aBgMedia(); return; }
    if (a === 'aobgmgo') { const M = this._aBgM; if (M) M.up = (M.up || []).concat([M.id]); this._aBgMedia(b.dataset.v); return; }
    if (a === 'aobgmup') { const M = this._aBgM; if (M && M.up && M.up.length) { const p = M.up.pop(); this._aBgMedia(p); } return; }
    if (a === 'aobgmpk') { this._aBgMediaPick(b.dataset.v); return; }
    if (a === 'aobgdel') { const n = b.dataset.v, url = '/aurora_one_bg/' + n; if (this._aBgDel !== n) { this._aBgDel = n; this._pToast(aoT('Dotknij jeszcze raz, aby usunąć obraz')); setTimeout(() => { if (this._aBgDel === n) this._aBgDel = null; }, 4000); return; }
      this._aBgDel = null; this._hass.callWS({type: 'aurora_one/bg/delete', name: n}).then(() => { this._aBgList(true); if (B.src === url) this._aBgSave(Object.assign(B, {src: ''}), 'Wyłączono tło'); else this._pToast(aoT('Usunięto obraz')); }).catch((e) => this._pToast(aoT('Nie udało się usunąć obrazu') + ': ' + ((e && e.message) || e))); return; } },
  _aBgIn(x, fin) {   /* suwaki: podglad na zywo (input), zapis po puszczeniu (change) */
    const k = x.dataset.aobg, v = +x.value, lb = x.parentElement && x.parentElement.querySelector('b'); if (lb) lb.textContent = k === 'blur' ? v + ' px' : v + '%';
    const rt = this.shadowRoot.getElementById('root'), dk = this._aMotif() !== 'studio' && this._aMotif() !== 'material' && this._aMotif() !== 'own' ? true : this._pStoDark();
    if (k === 'dim') rt.style.setProperty('--aobg-dim', dk ? `rgba(0, 0, 0, ${v / 100})` : `rgba(255, 255, 255, ${v / 100})`); if (k === 'blur') rt.style.setProperty('--aobg-b', v + 'px'); if (k === 'op') rt.style.setProperty('--aobg-op', v + '%');
    if (fin) { const B = this._aBg(); B[k] = v; this._aBgSave(B); } },
  _aBgFile(inp) { const f = inp.files && inp.files[0]; inp.value = ''; if (f) this._aBgUpload(f); },
  _aBgH() {   /* Ustawienia -> Wyglad: sekcja Tlo */
    const B = this._aBg(), adm = this._aBgAdm(); if (this._aBgL === undefined) this._aBgList();
    const th = (src, name, on, del) => `<div><button class="aobg-t${on ? ' on' : ''}${src ? '' : ' none'}" data-a="aobgsel" data-v="${esc(src)}" ${src ? `style="background-image:url('${esc(aoBgUrl(src)).replace(/'/g, '%27')}')"` : ''}><span>${esc(name)}</span></button>${del ? `<button class="aobg-x" data-a="aobgdel" data-v="${esc(del)}" title="${esc(aoT('Usuń obraz'))}"><ha-icon icon="mdi:close"></ha-icon></button>` : ''}</div>`;
    const U = (this._aBgL || []).map((x) => th(x.url, aoT('Własny'), B.src === x.url, adm ? x.name : ''));
    const gal = `<div class="aobg-g">${th('', aoT('Bez obrazu'), !B.src, '')}${AO_BG_BUILTIN.map((x) => th('builtin:' + x[0], aoT(x[1]), B.src === 'builtin:' + x[0], '')).join('')}${U.join('')}</div>`;
    const M = this._aBgM, med = M ? `<div class="aobg-m"><div class="aobg-mh">${M.up && M.up.length ? `<button data-a="aobgmup" title="${esc(aoT('Wstecz'))}"><ha-icon icon="mdi:arrow-left"></ha-icon></button>` : ''}<b>${esc(M.title || aoT('Multimedia'))}</b><button data-a="aobgmed" title="${esc(aoT('Zamknij'))}"><ha-icon icon="mdi:close"></ha-icon></button></div>${M.busy ? `<div class="empty">${aoT('Wczytuję…')}</div>` : M.err ? `<div class="empty">${esc(M.err)}</div>` : M.items.length ? `<div class="aobg-ml">${M.items.map((x) => x.can_expand ? `<button data-a="aobgmgo" data-v="${esc(x.media_content_id)}"><ha-icon icon="mdi:folder-outline"></ha-icon><span>${esc(x.title)}</span></button>` : `<button class="img" data-a="aobgmpk" data-v="${esc(x.media_content_id)}"${x.thumbnail ? ` style="background-image:url('${esc(x.thumbnail).replace(/'/g, '%27')}')"` : ''}><span>${esc(x.title)}</span></button>`).join('')}</div>` : `<div class="empty">${aoT('Brak obrazów w tym folderze')}</div>`}</div>` : '';
    const sl = (k, l, mn, mx, u) => `<label><span>${aoT(l)}</span><input type="range" min="${mn}" max="${mx}" step="1" value="${B[k]}" data-aobg="${k}"><b>${B[k]}${u}</b></label>`;
    const seg = (a, cur, L) => `<div class="thm" style="margin:2px 0 6px">${L.map((x) => `<button class="${cur === x[0] ? 'on' : ''}" data-a="${a}" data-v="${x[0]}">${aoT(x[1])}</button>`).join('')}</div>`;
    const ctl = B.src ? `<div class="aobg-s">${sl('dim', 'Przyciemnienie', 0, 80, '%')}${sl('blur', 'Rozmycie', 0, 24, ' px')}${sl('op', 'Krycie kafelków', 60, 100, '%')}</div><div class="note" style="font-size:12px;opacity:.65;margin:8px 0 2px">${aoT('Kadrowanie')}</div>${seg('aobgfit', B.fit, [['cover', 'Wypełnij ekran'], ['contain', 'Cały obraz']])}${B.fit === 'cover' ? seg('aobgpos', B.pos, [['top', 'Góra'], ['center', 'Środek'], ['bottom', 'Dół']]) : ''}` : '';
    const btn = adm ? `<div class="aobg-b"><button class="row" data-a="aobgup"${this._aBgNo ? ' disabled' : ''}><ha-icon icon="mdi:image-plus-outline"></ha-icon><span>${aoT('Wgraj z urządzenia')}</span></button><button class="row${M ? ' on' : ''}" data-a="aobgmed"${this._aBgNo ? ' disabled' : ''}><ha-icon icon="mdi:folder-multiple-image"></ha-icon><span>${aoT('Z Multimediów Home Assistanta')}</span></button></div><input type="file" id="aobgf" accept="image/*" hidden>` : '';
    const st = this._aBgBusy ? `<div class="note" style="font-size:13px;margin:4px 0 8px"><ha-icon icon="mdi:progress-upload" style="--mdc-icon-size:16px"></ha-icon> ${esc(this._aBgBusy)}</div>` : this._aBgNo && adm ? `<div class="note" style="font-size:12px;color:var(--tc-ffb4a0, #ffb4a0);margin:4px 0 8px">${aoT('Wgrywanie obrazów wymaga ponownego uruchomienia Home Assistanta po aktualizacji Aurora One. Gotowe grafiki działają od razu.')}</div>` : '';
    return `<div class="vc gl aobgv"><h4>${aoT('Tło')}</h4>${gal}${st}${btn}${med}${ctl}<div class="note" style="font-size:12px;opacity:.65;margin-top:8px">${aoT('Tło i jego ustawienia dotyczą tego urządzenia (jak motyw). Wgrane obrazy są w galerii na wszystkich urządzeniach; wgrany obraz jest zmniejszany do 1920 px. W trybie oszczędnym kafelki są prawie pełne, bez efektu szkła.')}${adm ? '' : ' ' + aoT('Obrazy wgrywa administrator.')}</div></div>`; },
});

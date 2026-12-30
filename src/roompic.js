/* ===== Aurora One 2.4: zdjecie pokoju =====
   Baner u gory widoku pokoju: wlasne zdjecie (pole `img` pokoju, wgrywane w Ustawieniach domu -> Pokoje), na nim nazwa, obecnosc,
   swiatla, temperatura i wilgotnosc. Pokoj bez zdjecia (albo ze zdjeciem usunietym z galerii) wyglada jak dotad.
   Baner lezy nad przewijana trescia (#vb) i przesuwa sie razem z nia - tresc widoku jest rysowana niezaleznie. */
const AO_RB_RX = /^\/aurora_one_bg\/[0-9a-f]{16}\.(webp|jpeg|png)$/;
const AO_RB_CSS = `#vw.rmbon { --rmbh: clamp(120px, 24vh, 220px); } #root #vw.rmbon.rmbon.rmbon.rmbon .vb { padding-top: calc(var(--rmbh) + 14px) !important; }
#rmb { position: absolute; z-index: 1; height: var(--rmbh); overflow: hidden; pointer-events: none; } #rmb .rbc { position: absolute; inset: 0; border-radius: 22px; overflow: hidden; will-change: transform; }
#rmb .rbi { position: absolute; inset: 0; background: center / cover no-repeat; } #rmb .rbi::after { content: ''; position: absolute; inset: 0; background: rgba(5, 9, 22, var(--rbd, 0)); }
#rmb .rbb { position: absolute; left: 10px; right: 10px; bottom: 10px; display: flex; align-items: center; gap: 12px; padding: 8px 14px; border-radius: 16px; background: rgba(14, 18, 28, .68); border: 1px solid rgba(255, 255, 255, .2); color: #fff; }
#rmb .rbt { flex: 1; min-width: 0; } #rmb .rbt b { display: block; font-size: 18px; font-weight: 600; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #rmb small { display: flex; align-items: center; gap: 6px; font-size: 13px; line-height: 1.35; color: #d9e0ea; white-space: nowrap; } #rmb small i { flex: none; width: 8px; height: 8px; border-radius: 50%; background: #9aa5b0; } #rmb small i.on { background: #5fd6a0; } #rmb small span + span::before { content: '· '; }
#rmb .rbv { flex: none; text-align: right; } #rmb .rbv b { display: block; font-size: 22px; font-weight: 500; line-height: 1.15; } #rmb .rbv small { justify-content: flex-end; }`;
const AO_RB_BAD = new Set();   /* zdjecia, ktorych nie dalo sie wczytac */

Object.assign(AuroraOneCard.prototype, {
  _aRbNight() { const s = this._s('sun.sun'); if (s === 'below_horizon' || s === 'above_horizon') return s === 'below_horizon'; const h = new Date().getHours(); return h < 7 || h >= 19; },
  _aRbRoom() {   /* pokoj otwartego widoku: szablon albo wlasny uklad pokoju; inne widoki = null */
    const v = this._vw; if (!v) return null; let id = ''; if (v.k === 'pokoj') id = v.a; else if (v.k === 'studiov') { const a = String(v.a || ''); if (a.indexOf('rtpl:') === 0) id = a.slice(5); else { const V = (((this._pStoCfg && this._pStoCfg()) || {}).views || {})[a]; id = (V && V.room) || ''; } } return (id && this._roomsL().find((x) => x.id === id)) || null; },
  _aRbH(r) {
    const v = (e) => (e ? this._n(e) : null), t = v(r.t), h = v(r.h), st = this._hass.states, LL = (r.dev || []).filter((x) => /^(light|switch)\./.test(x[0]) && !/hdmi/i.test(x[1] + ' ' + x[0]) && st[x[0]]), lo = LL.filter((x) => this._s(x[0]) === 'on').length, occ = r.occ && this._s(r.occ) === 'on';
    const sub = (r.occ ? `<i class="${occ ? 'on' : ''}"></i><span>${occ ? 'ktoś jest' : 'pusto'}</span>` : '') + (LL.length ? `<span>${lo ? lo + ' ' + aoHlPl(lo, 'światło', 'światła', 'świateł') : 'światła zgaszone'}</span>` : '');
    return `<div class="rbi" style="background-image:url('${r.img}');--rbd:${this._aRbNight() ? (lo ? .12 : .42) : 0}"></div><div class="rbb"><div class="rbt"><b>${esc(r.name)}</b>${sub ? `<small>${sub}</small>` : ''}</div>${t !== null || h !== null ? `<div class="rbv">${t !== null ? `<b>${t.toFixed(1).replace('.', AO_LNG === 'en' ? '.' : ',')}°</b>` : ''}${h !== null ? `<small>${Math.round(h)}%</small>` : ''}</div>` : ''}</div>`; },
  _aRbDraw() {   /* wolane razem z naglowkiem widoku */
    const vw = this.shadowRoot && this.shadowRoot.getElementById('vw'), vb = vw && vw.querySelector('#vb'); if (!vb || !this._hass) return; const r = this._aRbRoom(); let el = vw.querySelector('#rmb');
    if (!r || !AO_RB_RX.test(r.img || '') || AO_RB_BAD.has(r.img)) { if (el) el.remove(); vw.classList.remove('rmbon'); return; }
    if (!el) { this._aCssOnce('aorbcss', AO_RB_CSS); el = document.createElement('div'); el.id = 'rmb'; el.innerHTML = '<div class="rbc"></div>'; vw.appendChild(el); vw.classList.add('rmbon');
      if (!vb.__rb) { vb.__rb = 1; vb.addEventListener('scroll', () => this._aRbMove(), {passive: true}); if (window.ResizeObserver) new ResizeObserver(() => this._aRbPos()).observe(vb); } this._aRbPos(); }
    const c = el.firstElementChild, h = this._aRbH(r); if (c.__h !== h) { c.__h = h; c.innerHTML = h; }
    if (this._aRbU !== r.img) { const u = this._aRbU = r.img, im = new Image(); im.onerror = () => { AO_RB_BAD.add(u); this._aRbDraw(); }; im.src = u; } this._aRbMove(); },
  _aRbPos() { const vw = this.shadowRoot.getElementById('vw'), vb = vw && vw.querySelector('#vb'), el = vw && vw.querySelector('#rmb'); if (!el) return; const s = getComputedStyle(vb), a = parseFloat(s.paddingLeft) || 0, b = parseFloat(s.paddingRight) || 0; el.style.top = vb.offsetTop + 'px'; el.style.left = vb.offsetLeft + a + 'px'; el.style.width = Math.max(0, vb.clientWidth - a - b) + 'px'; this._aRbMove(); },
  _aRbMove() { const vw = this.shadowRoot.getElementById('vw'), el = vw && vw.querySelector('#rmb'); if (el) el.firstElementChild.style.transform = `translateY(${-vw.querySelector('#vb').scrollTop}px)`; },
  _aRbFld(r) {   /* Ustawienia domu -> Pokoje: pole "Zdjecie pokoju" */
    const H = this._aHs, own = AO_RB_RX.test(r.img || ''), G = this._aBgL || [];
    return `<div class="aohsfl" style="grid-column:1/-1"><span>Zdjęcie pokoju</span>${own ? `<div style="height:120px;border-radius:14px;margin:6px 0;background:url('${r.img}') center / cover no-repeat"></div>` : ''}<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><button class="aohsb" data-hs="rimgup"${H.imgB ? ' disabled' : ''}>${H.imgB ? 'Wgrywam…' : 'Wgraj zdjęcie'}</button><button class="aohsb" data-hs="rimgg">Z galerii</button>${own ? '<button class="aohsb" data-hs="rimgx">Usuń zdjęcie</button>' : ''}</div>${H.imgG ? (H.imgG === 1 ? '<div class="aohsm">Wczytuję…</div>' : G.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px">${G.filter((x) => AO_RB_RX.test(x.url)).map((x) => `<button data-hs="rimgs" data-v="${esc(x.url)}" aria-label="Wybierz zdjęcie" style="height:70px;border:0;border-radius:12px;cursor:pointer;background:url('${esc(x.url)}') center / cover no-repeat"></button>`).join('')}</div>` : '<div class="aohsm">Brak wgranych obrazów</div>') : ''}<div class="aohsm">Pokazuje się jako baner u góry widoku tego pokoju, w nocy jest przyciemnione. Bez zdjęcia widok wygląda jak dotąd.</div></div>`; },
  _aRbAct(a, ds) {   /* przyciski pola; true = obsluzone */
    if (!/^rimg/.test(a)) return false; const H = this._aHs, r = this._aHsTgt(); if (!r) return true;
    if (a === 'rimgx') { delete r.img; H.dirty = true; } if (a === 'rimgs') { r.img = ds.v; H.imgG = 0; H.dirty = true; }
    if (a === 'rimgg') { H.imgG = H.imgG ? 0 : 1; if (H.imgG) this._hass.callWS({type: 'aurora_one/bg/list'}).then((L) => { this._aBgL = Array.isArray(L) ? L : []; }, () => { this._aBgL = this._aBgL || []; }).then(() => { if (this._aHs === H && H.imgG) { H.imgG = 2; this._aHsDraw(); } }); }
    if (a === 'rimgup') { if (!this._aBgAdm()) { this._pToast(aoT('Obrazy wgrywa administrator')); return true; } const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => { const f = i.files && i.files[0]; if (f) this._aRbUp(f, r.id); }; i.click(); return true; }
    this._aHsDraw(); return true; },
  _aRbUp(f, id) { const H = this._aHs, red = () => { if (this._aHs === H) this._aHsDraw(); }; H.imgB = 1; red();
    return this._aBgPrep(f, 1600).then((p) => this._hass.callWS({type: 'aurora_one/bg/upload', data: p.data, ext: p.ext})).then((q) => { H.imgB = 0; H.imgG = 0; this._aBgL = undefined; this._aBgLp = 0; const r = (H.d.rooms || []).find((x) => x.id === id); if (r) { r.img = q.url; H.dirty = true; } red(); }, (e) => { H.imgB = 0; red(); this._pToast(aoT('Nie udało się wgrać obrazu') + ': ' + ((e && e.message) || e)); }); },
});

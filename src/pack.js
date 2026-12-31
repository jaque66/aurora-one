/* ===== Aurora One 2.4: gotowe widoki bez dziur, przejscia okien, panel w pokoju =====
   Uklad widoku (tablet, komputer): karty trafiaja do krotszej kolumny, ostatni wiersz rownych kart dzieli cala szerokosc,
   a ostatnia karta krotszej kolumny dociaga do dolu sasiedniej. Telefon i wlasne uklady widokow bez zmian. */
const AO_PK_CSS = `#root.bn #vw .aopk.aopk { display: grid !important; grid-template-columns: repeat(6, minmax(0, 1fr)) !important; grid-auto-rows: 4px; gap: 0 16px !important; align-items: start; align-content: start; }
#root.bn #vw #aul.aopk, #root.bn #vw #dvl.aopk { padding: 0 !important; }
#root.bn #vw .aopk.aopk > *, #root.bn #vw .aopk.aopk > #vb1 > *, #root.bn #vw .aopk.aopk > #vb2 > * { margin-top: 0 !important; margin-bottom: 0 !important; max-width: none !important; width: auto !important; min-width: 0; order: 0 !important; box-sizing: border-box; grid-column: 1 / -1; } #root.bn #vw .aopk.aopk .vc { margin: 0 !important; }
#root.bn:not(.sto-m) #vw .aobts { columns: 2; column-gap: 36px; } #root #vw .aobts > .bt { break-inside: avoid; }
#root.bn:not(.sto-m) #vw .vb > .tl { border-left: 0; margin-left: 0; padding-left: 0; columns: 2; column-gap: 24px; } #root.bn:not(.sto-m) #vw .vb > .tl .tk { margin: 0 0 0 4px; padding: 0 0 12px 18px; border-left: 2px solid rgba(127,140,165,.3); break-inside: avoid; } #root.bn:not(.sto-m) #vw .vb > .tl .tk::before { left: -6px; }
.chrow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 8px; } #root .chrow > .chst { margin: 0; } #root .chrow > .chpp[hidden] { display: none; } #root .chpp { min-width: 0; } #root .chpp :is(ha-icon, ao-i) { --mdc-icon-size: 18px; flex: none; opacity: .7; }
#root.noan #vw, #root.noan #vw.vin #vb > *, #root.noan #vw.vin .st-g > .st, #root.noan.vback #bento, #root.noan #sh, #root.noan #rmn, #root.noan #menu, #root.noan #ov .bd, #root.noan #stopop, #root.noan #stopop > *, #root.noan .aolp, #root.noan .aolpw { animation: none !important; transition: none !important; }
#root.noan #vw.on.out, #root.noan #sh.out, #root.noan #rmn.out, #root.noan #menu.out, #root.noan #ov.out .bd { visibility: hidden !important; }`;
const AO_PK_EQ = {klimat: 2};   /* widoki z kartami jednakowego rozmiaru: stala liczba kolumn, bez poszerzania i dociagania ostatniej karty */
/* czyste liczenie: C = [{full, h}], n = liczba kolumn; wynik [{c, s, y, h}] (kolumna 0-5, szerokosc 1-6, gora i wysokosc w px); mes(i, s) = wysokosc karty przy innej szerokosci; same = bez poszerzania i dociagania */
function aoPack(C, n, mes, same) {
  const out = [], G = 16, w = 6 / n; let y = 0, i = 0;
  while (i < C.length) {
    if (C[i].full) { out[i] = {c: 0, s: 6, y, h: C[i].h}; y += C[i].h + G; i++; continue; }
    let j = i; while (j < C.length && !C[j].full) j++;
    const k = j - i, hs = C.slice(i, j).map((x) => x.h), eq = Math.max(...hs) - Math.min(...hs) <= 12, r = k % n;
    if (!same && (k < n || (eq && r))) {   /* malo kart albo rowne karty: wiersze, ostatni na cala szerokosc */
      for (let a = i; a < j; a += n) { const m = Math.min(n, j - a), s = 6 / m, H = []; for (let b = 0; b < m; b++) H.push(m === n ? C[a + b].h : mes(a + b, s)); const mx = Math.max(...H), mn = Math.min(...H), fit = mx - mn <= 180; for (let b = 0; b < m; b++) out[a + b] = {c: b * s, s, y, h: fit ? mx : H[b]}; y += mx + G; }
    } else {
      const B = Array(n).fill(y), last = Array(n).fill(-1);
      for (let a = i; a < j; a++) { let c = 0; for (let b = 1; b < n; b++) if (B[b] < B[c] - 8) c = b; out[a] = {c: c * w, s: w, y: B[c], h: C[a].h}; B[c] += C[a].h + G; last[c] = a; }
      const mx = Math.max(...B); for (let b = 0; b < n; b++) { const d = mx - B[b]; if (!same && last[b] >= 0 && d > 0 && d <= 180) out[last[b]].h += d; } y = mx;
    }
    i = j;
  }
  return out;
}
Object.assign(AuroraOneCard.prototype, {
  _aNoAn() { try { return localStorage.getItem('aone_noan') === '1'; } catch (e) { return false; } },
  _aNoAnSet() { const r = this.shadowRoot && this.shadowRoot.getElementById('root'); this._aCssOnce('aopkcss', AO_PK_CSS); if (r) r.classList.toggle('noan', this._aNoAn()); },
  _aPkBox() { const vb = this.shadowRoot && this.shadowRoot.getElementById('vb'), k = this._vw && this._vw.k; if (!vb || !k) return null; if (k === 'automatyzacje') return vb.querySelector('#aul'); if (k === 'urzadzenia') return vb.querySelector('#dvl'); if (k === 'system') return vb.querySelector('#syl'); return ['studiov', 'pokoj', 'tv', 'radio', 'asystent', 'skform', 'dom', 'porzadki', 'osoby', 'kamery', 'ustawienia', 'guard'].indexOf(k) >= 0 ? null : vb; },
  /* widok Asystent: wybrany potok obok stanu; "preferowany" pokazuje tez nazwe potoku ustawionego w HA */
  _aPipeT() { const e = this._pipe(), o = e && this._hass.states[e], v = o ? String(o.state) : '', L = this._ppL; if (o && ['unavailable', 'unknown', ''].indexOf(v) < 0 && v !== 'preferred') return v; const p = L && (L.pipelines || []).find((x) => x.id === L.preferred_pipeline); return p ? p.name : ''; },
  _aPipeD() { const el = this.shadowRoot.getElementById('chpp'); if (!el) return; if (!this._ppT || Date.now() - this._ppT > 300000) { this._ppT = Date.now(); this._hass.callWS({type: 'assist_pipeline/pipeline/list'}).then((r) => { this._ppL = r; this._aPipeD(); }).catch(() => { /* bez nazwy preferowanego potoku */ }); }
    const n = this._aPipeT(), pf = n && this._s(this._pipe()) === 'preferred', k = n + '|' + pf; if (el.dataset.t === k) return; el.dataset.t = k; el.hidden = !n; el.innerHTML = n ? aoIc(`<ha-icon icon="mdi:source-branch"></ha-icon><span><span>Potok:</span> <span data-notr>${esc(n)}</span>${pf ? ' <span>(preferowany)</span>' : ''}</span>`) : ''; this._aIcH(); },
  _aPk() {   /* ulozenie kart otwartego widoku; wolane po narysowaniu i po zmianie wysokosci karty */
    const vb = this.shadowRoot && this.shadowRoot.getElementById('vb'); if (!vb) return; const rt = this.shadowRoot.getElementById('root'), box = this._aPkBox(), W = box ? box.clientWidth : 0;
    const kids = box ? Array.from(box.children).reduce((a, e) => a.concat(e.id === 'vb1' || e.id === 'vb2' ? Array.from(e.children) : [e]), []).filter((e) => e.tagName !== 'STYLE' && e.offsetHeight > 0) : [];
    const on = !!box && W >= 760 && rt.classList.contains('bn') && !rt.classList.contains('sto-m') && !this._ved && !box.classList.contains('vfree') && kids.some((e) => e.classList.contains('vc'));
    if (this._pkOn && (this._pkOn !== box || !on)) { const o = this._pkOn; o.classList.remove('aopk'); if (!o.classList.contains('vfree')) (this._pkK || []).forEach((e) => { e.style.gridColumn = e.style.gridRow = e.style.minHeight = ''; }); this._pkOn = null; this._pkK = null; if (this._pkRo) this._pkRo.disconnect(); }
    if (box && !W && typeof ResizeObserver === 'function') { this._pkRO().observe(box); this._pkS = null; }   /* widok jeszcze ukryty (przejscie miedzy widokami): ulozenie zaraz po pokazaniu */
    if (!on) return; const st = vb.scrollTop, k = this._vw.k, n = AO_PK_EQ[k] ? AO_PK_EQ[k] : W >= 1500 ? 3 : 2;
    box.classList.add('aopk'); this._pkOn = box; this._pkK = kids; const full = (e) => !e.classList.contains('vc') || e.id === 'vcw' || e.classList.contains('wxbg') || e.classList.contains('aowd');
    kids.forEach((e) => { e.style.minHeight = ''; e.style.gridRow = ''; e.style.gridColumn = full(e) ? '1 / -1' : 'span ' + 6 / n; });
    const C = kids.map((e) => ({full: full(e), h: e.offsetHeight})), P = aoPack(C, n, (i, s) => { kids[i].style.gridColumn = 'span ' + s; return kids[i].offsetHeight; }, !!AO_PK_EQ[k]);
    P.forEach((p, i) => { const e = kids[i], r = Math.round(p.y / 4) + 1; e.style.gridColumn = (p.c + 1) + ' / span ' + p.s; e.style.gridRow = r + ' / span ' + Math.max(1, Math.ceil(p.h / 4)); if (p.h > e.offsetHeight + 1) e.style.minHeight = p.h + 'px'; });
    if (vb.scrollTop !== st) vb.scrollTop = st;
    if (typeof ResizeObserver === 'function') { const ro = this._pkRO(); ro.disconnect(); ro.observe(vb); kids.forEach((e) => ro.observe(e)); }
    this._pkS = this._pkSig(); },
  _pkRO() { return this._pkRo || (this._pkRo = new ResizeObserver(() => { if (this._pkS === null) { const b = this._aPkBox(); if (b && b.clientWidth) { this._pkS = ''; this._aPk(); } return; } cancelAnimationFrame(this._pkF); this._pkF = requestAnimationFrame(() => { const s = this._pkSig(); if (s !== this._pkS) this._aPk(); }); })); },
  _pkSig() { return this._pkOn ? this._pkOn.clientWidth + '|' + (this._pkK || []).map((e) => e.offsetHeight).join() : ''; },
  /* panel w pokoju: urzadzenie rozpoznane po nazwie w temacie MQTT (np. .../panel-salon/wiadomosc -> "Panel Salon") */
  _aPnl(r) { const t = String((r && r.msg) || ''); if (!t) return null; const D = (this._hass && this._hass.devices) || {}, E = (this._hass && this._hass.entities) || {}, sl = (x) => String(x || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), S = t.split('/').map(sl).filter((x) => x.length > 3);
    const id = Object.keys(D).find((i) => [D[i].name_by_user, D[i].name].some((n) => n && S.indexOf(sl(n)) >= 0)); if (!id) return {t, n: '', on: null};
    const es = Object.keys(E).filter((e) => E[e].device_id === id && this._hass.states[e]); return {t, n: D[id].name_by_user || D[id].name, on: es.length ? es.some((e) => this._hass.states[e].state !== 'unavailable') : null}; },
  _aPnlT(r) { const p = this._aPnl(r); if (!p) return ''; return `<span data-notr>${esc(p.n || r.name || r.id)}</span>${p.on === null ? '' : p.on ? ' · <span>połączony</span>' : ' · <span style="color:var(--tc-ffc24b, #ffc24b)">niedostępny</span>'}`; },
  _aPnlH(rid) { const r = this._roomsL().find((x) => x.id === rid); if (!r || !r.msg) return ''; return `<div class="vc gl"><h4>Panel w pokoju</h4><button class="row" data-a="msgdlg" data-r="${esc(r.id)}"><ha-icon icon="mdi:message-text-outline"></ha-icon><div><b>Wyślij wiadomość na panel</b><small><span>Do:</span> ${this._aPnlT(r)}</small></div></button></div>`; },
  _aPnlHs(r) { if (!r.msg) return ''; const p = this._aPnl(r); return `<small class="aohsm" style="grid-column:1/-1">${p.n ? '<span>Rozpoznany panel:</span> ' + this._aPnlT(r) : 'Nie rozpoznano panelu po temacie. Sprawdź, czy temat jest taki sam jak w ustawieniach panelu.'}</small>`; },
});

/* ===== Aurora One 2.2: zapisane stacje radia (integracja Frontier Silicon) w oknie odtwarzacza =====
   Lista pochodzi z pamieci radia (przegladarka multimediow HA: <zrodlo>/preset). Odczyt tylko przy wlaczonym radiu; ostatnia lista
   zostaje na urzadzeniu, wiec stacje mozna wybrac takze przy wylaczonym (wybor wlacza radio). */
Object.assign(AuroraOneCard.prototype, {
  _aPrOn(e) { const r = ((this._hass && this._hass.entities) || {})[e]; return !!r && r.platform === 'frontier_silicon'; },
  _aPrC(e) { const A = (this._prC = this._prC || {}); if (!A[e]) { let m = {}; try { m = JSON.parse(localStorage.getItem('aone_pr:' + e) || '{}') || {}; } catch (x) { m = {}; } A[e] = {m, t: {}}; } return A[e]; },   /* m: zrodlo -> [[id, nazwa]] */
  _aPrLoad(e) {
    const o = this._hass.states[e], src = o && (o.attributes || {}).source; if (!src || ['off', 'unavailable', 'unknown', 'standby'].includes(o.state)) return; const C = this._aPrC(e); if (C.busy || Date.now() - (C.t[src] || 0) < 600000) return; C.busy = 1; C.t[src] = Date.now();
    this._hass.callWS({type: 'media_player/browse_media', entity_id: e, media_content_type: 'channels', media_content_id: src + '/preset'}).then((r) => {
      const L = ((r && r.children) || []).filter((x) => x.can_play && String(x.title || '').trim()).map((x) => [x.media_content_id, String(x.title).trim()]), was = JSON.stringify(C.m); if (L.length) { C.m[src] = L; C.l = src; } else delete C.m[src];
      if (JSON.stringify(C.m) !== was) { try { localStorage.setItem('aone_pr:' + e, JSON.stringify(C.m)); } catch (x) { /* ignore */ } } }).catch(() => { C.t[src] = Date.now() - 540000; })   /* blad: ponowna proba za minute */
      .then(() => { C.busy = 0; if (this._ovK === 'sheet' && this._shF === 'mplayer' && this._mpE === e && !this._aSelOpen()) this._pSheet('mplayer'); if (this._aOp && this._aOp.e === e) { this._aOp.k = ''; this._aOpDraw(); } }); },
  _aPrCur(L, t) {   /* grajaca stacja: tytul „Stacja” albo „Stacja - utwor” (najdluzsza pasujaca nazwa) */
    const s = String(t || '').toLowerCase(); let b = ''; L.forEach((x) => { const n = x[1].toLowerCase(); if ((s === n || s.indexOf(n + ' - ') === 0) && n.length > b.length) b = n; }); const f = b && L.find((x) => x[1].toLowerCase() === b); return f ? f[0] : ''; },
  _aPrH(e, cls) {
    if (!this._aPrOn(e)) return ''; this._aPrLoad(e); const C = this._aPrC(e), o = this._hass.states[e], a = o.attributes || {}, ks = Object.keys(C.m); const L = C.m[a.source] || C.m[C.l] || C.m[ks[0]]; if (!L || !L.length) return '';
    const cur = ['off', 'unavailable', 'unknown', 'standby'].includes(o.state) ? '' : this._aPrCur(L, a.media_title); return `<div class="${cls || 'mpft'}"><select data-prs="${esc(e)}" aria-label="Zapisane stacje"><option value="">Zapisane stacje</option>${L.map((x) => `<option value="${esc(x[0])}"${x[0] === cur ? ' selected' : ''}>${esc(x[1])}</option>`).join('')}</select></div>`; },
  _aSelOpen() { const x = this.shadowRoot.activeElement; return !!x && x.tagName === 'SELECT' && Date.now() - (this._slT || 0) < 20000; }   /* rozwinieta lista: nie odswiezaj okna pod palcem */
});

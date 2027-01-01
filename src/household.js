/* ===== 2.6: Domownicy – widoki, dock, strona startowa i prawo do ukladania dla kazdego konta HA; podglad „zobacz jako” =====
   Zapis w konfiguracji domu: cfg.household[<id konta HA>] = {hide: [widoki ukryte przez administratora], hideMe: [ukryte przez osobe], dock: [widoki], start: 'pogoda' | 'pokoj:<id>', edit: true, shared: true (wspolny ekran)}; brak wpisu = ustawienia wspolne.
   Osoba zmienia swoje hideMe, dock i start sama: Ustawienia -> Moje (aurora_one/household/me).
   Ukrycie widoku porzadkuje menu - nie jest zabezpieczeniem. Prawo do ukladania sprawdza integracja (aurora_one/layout/set). */
var AO_AS = null, AO_ST0 = false;   /* var: karta moze dostac hass, zanim wczyta sie ten plik */
const AOHH_ADM = ['urzadzenia'], AOHH_NOST = ['guard', 'system', 'urzadzenia'];
const AO_AS_CSS = `#aoas{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:9000;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:6px 6px 6px 14px;border-radius:999px;background:#ffb340;color:#1b1405;font-size:13px;font-weight:600;box-shadow:0 6px 22px rgba(0,0,0,.4)}
#aoas span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}#aoas button{flex:none;border:0;border-radius:999px;padding:8px 14px;background:#1b1405;color:#fff;font:inherit;cursor:pointer}`;

Object.assign(AuroraOneCard.prototype, {
  _aMe() { const u = this._hass && this._hass.user, H = PC.household; return (u && H && typeof H === 'object' && H[u.id]) || null; },
  _aMeHid(k) { const m = this._aMe(); return !!(m && k !== 'ustawienia' && [m.hide, m.hideMe].some((L) => Array.isArray(L) && L.indexOf(k === 'events' ? 'kalendarz' : k) >= 0)); },
  _aShared() { const m = this._aMe(); return !!(m && m.shared === true); },   /* wspolny ekran, np. tablet na scianie */
  _aMyDock() {   /* wlasny dock osoby (null = wspolny); w edytorze zawsze wspolny */
    const m = this._aMe(); if (this._stEd || !m || !Array.isArray(m.dock) || !m.dock.length) return null; const ok = this._aVwOk();
    return m.dock.filter((k, i, a) => a.indexOf(k) === i && !this._aVwHid(k) && (k === 'lights' || (/^sv:/.test(k) ? this._pStudio() && this._pStoViews().some((v) => 'sv:' + v.id === k) : PULSE_VIEWS[k] && (!ok[k] || ok[k]())))); },
  _aEdOk() { const m = this._aMe(); return !AO_AS && !!(this._hass && this._hass.user && (this._hass.user.is_admin || (m && m.edit === true))); },   /* kto moze zmieniac uklad */
  _aStart() {   /* strona startowa osoby: raz po wczytaniu strony */
    if (AO_ST0 || !AO_CF.got || !this.isConnected || (this._pStoSv && this._pStoSv())) return; AO_ST0 = true;
    if (this._vw || this._stEd || this._aoe || /[?&]aoe(dit)?=1/.test(location.search) || /^#pokoj-/.test(location.hash || '')) return; setTimeout(() => this._aStartGo(), 60); },
  _aStartGo() {
    const m = this._aMe(), s = m && typeof m.start === 'string' ? m.start : ''; if (!s || this._vw || this._stEd || this._aoe) return;
    if (/^pokoj:/.test(s)) { const id = s.slice(6); if ((PC.rooms || []).some((r) => r.id === id)) this._pOpen('pokoj', id); return; }
    const ok = this._aVwOk(); if (AOHH_NOST.indexOf(s) >= 0 || this._aVwHid(s)) return; if (/^sv:/.test(s)) { if (this._pStudio() && this._pStoViews().some((v) => 'sv:' + v.id === s)) this._pGo(s); return; } if (PULSE_VIEWS[s] && (!ok[s] || ok[s]())) this._pGo(s); },
  /* --- podglad „zobacz jako”: karta dostaje konto wybranej osoby, polecenia dalej wysyla administrator --- */
  _aAsH(h) { if (!AO_AS || !h || h.__ao) return h; if (this._aAsC && this._aAsC.__ao === h) return this._aAsC; return (this._aAsC = Object.assign({}, h, {user: AO_AS, __ao: h})); },
  _aAsSet(u) {
    const h = this._hass.__ao || this._hass; if (u && !(h.user || {}).is_admin) return; AO_AS = u ? Object.assign({}, h.user, {id: u.id, name: u.n, is_admin: !!u.adm, is_owner: false}) : null; this._aAsC = null;
    const go = () => { this._pg = {}; this._pDk = null; this._aDep = null; this.hass = h; this._pTb(); this._pRender(); this._aAsBar(); if (u) this._aStartGo(); else { this._usT = 'h'; this._pOpen('ustawienia'); } };
    if (this._vw) { this._pCloseV(); setTimeout(go, 450); } else go(); },
  _aAsBar() {
    const R = this.shadowRoot.getElementById('root') || this.shadowRoot; let b = this.shadowRoot.getElementById('aoas'); if (!AO_AS) { if (b) b.remove(); return; } this._aCssOnce('aoascss', AO_AS_CSS);
    if (!b) { b = document.createElement('div'); b.id = 'aoas'; R.appendChild(b); b.addEventListener('click', (e) => { e.stopPropagation(); if (e.target.closest('button')) this._aAsSet(null); }); }
    b.innerHTML = `<span>${esc(aoT('Podgląd jako') + ' ' + AO_AS.name)}</span><button>Zakończ</button>`; },
  /* --- Ustawienia domu -> Domownicy --- */
  _aHhLoad() { if (this._aHhU || this._aHhB) return; this._aHhB = 1; this._hass.callWS({type: 'config/auth/list'}).then((L) => { this._aHhU = (Array.isArray(L) ? L : []).filter((u) => !u.system_generated && u.is_active !== false).map((u) => ({id: u.id, n: u.name || u.username || u.id, adm: (u.group_ids || []).indexOf('system-admin') >= 0})); }).catch(() => { this._aHhU = []; }).then(() => { this._aHhB = 0; if (this._aHs && this._aHs.tab === 'house') this._aHsDraw(); }); },
  _aHhViews(adm) {   /* [klucz, nazwa, ikona] widokow dostepnych dla konta */
    const ok = this._aVwOk(), L = []; AOHS_VW.forEach((k) => { if (AOHS_VWM[k]) k = 'sport'; if (L.indexOf(k) < 0 && PULSE_VIEWS[k] && (adm || AOHH_ADM.indexOf(k) < 0) && (!ok[k] || ok[k]())) L.push(k); });
    const V = this._pStudio() ? this._pStoViews().filter((v) => v && v.id && !v.room && !/^rtpl|^vw_/.test(v.id)).map((v) => ['sv:' + v.id, v.name || 'Widok', v.icon || 'mdi:view-dashboard-outline']) : [];
    return V.concat(L.map((k) => [k, PULSE_VIEWS[k][0], PULSE_VIEWS[k][1]])); },
  _aHhPut(uid, k, v) {   /* zmiana jednego pola; puste wartosci i puste wpisy znikaja z konfiguracji */
    const H = this._aHs, d = H.d, was = JSON.stringify(d.household || null), A = JSON.parse(JSON.stringify(d.household || {})), m = A[uid] || {}; if (v == null || v === '' || v === false || (Array.isArray(v) && !v.length)) delete m[k]; else m[k] = v;
    if (Object.keys(m).length) A[uid] = m; else delete A[uid]; if (Object.keys(A).length) d.household = A; else delete d.household; if (JSON.stringify(d.household || null) !== was || k === 'hide') H.dirty = true; this._aHsDraw(); },
  _aHhField(f) {
    const H = this._aHs, u = H.hh, m = (H.d.household || {})[u] || {}, q = f.dataset.lk; if (!u) return;
    if (q === 'start') this._aHhPut(u, 'start', f.value); else if (q === 'edit' || q === 'shared') this._aHhPut(u, q, f.checked); else if (q === 'add') { if (f.value) this._aHhPut(u, 'dock', (m.dock || []).concat(f.value)); }
    else if (q === 'view') { const L = (m.hide || []).filter((x) => x !== f.dataset.hf); if (!f.checked) L.push(f.dataset.hf); if (((m.hide || []).indexOf(f.dataset.hf) < 0) === f.checked) return; if (!f.checked) { const A = JSON.parse(JSON.stringify(H.d.household || {})), x = A[u] || (A[u] = {}); if (Array.isArray(x.dock)) { x.dock = x.dock.filter((y) => y !== f.dataset.hf); if (!x.dock.length) delete x.dock; } if (x.start === f.dataset.hf) delete x.start; H.d.household = A; } this._aHhPut(u, 'hide', L); } },   /* ukryty widok znika tez z wlasnego docka i strony startowej */
  _aHhAct(ds) {
    const H = this._aHs, u = H.hh, m = (H.d.household || {})[u] || {}, D = (m.dock || []).slice(), i = +ds.i;
    if (ds.q === 'open') { H.hh = ds.v; this._aHsDraw(); this._aHsTop(); } else if (ds.q === 'back') { H.hh = null; this._aHsDraw(); }
    else if (ds.q === 'own') { const V = this._aHhViews(((this._aHhU || []).find((x) => x.id === u) || {}).adm).map((x) => x[0]), c = this._pDockIds().filter((x) => x === 'lights' || (V.indexOf(x) >= 0 && (m.hide || []).indexOf(x) < 0)); this._aHhPut(u, 'dock', c.length ? c : ['lights']); }
    else if (ds.q === 'shared') this._aHhPut(u, 'dock', null); else if (ds.q === 'del') { D.splice(i, 1); this._aHhPut(u, 'dock', D); }
    else if (ds.q === 'mv') { const j = i + +ds.d; if (j < 0 || j >= D.length) return; [D[i], D[j]] = [D[j], D[i]]; this._aHhPut(u, 'dock', D); }
    else if (ds.q === 'as') { if (H.dirty) return; const x = (this._aHhU || []).find((y) => y.id === u); if (x) this._aAsSet(x); } },
  _aHhStartH(m, V, rooms, no, hk) {   /* wybor strony startowej; hk: 'hh' = formularz administratora, 'me' = Ustawienia -> Moje */
    const opt = (v, n, s) => `<option value="${esc(v)}"${s ? ' selected' : ''}>${esc(n)}</option>`, ST = V.filter((v) => AOHH_NOST.indexOf(v[0]) < 0 && !no(v[0])), RM = (rooms || []).filter((r) => r.id), known = !m.start || ST.some((v) => v[0] === m.start) || RM.some((r) => 'pokoj:' + r.id === m.start);
    return `<div class="aohsf"><label>Strona startowa</label><div><select data-hf="start" data-hk="${hk}" data-lk="start">${opt('', aoT('Ekran główny'), !m.start)}${known ? '' : opt(m.start, aoT('niedostępna'), true)}${ST.map((v) => opt(v[0], aoT(v[1]), m.start === v[0])).join('')}${RM.map((r) => opt('pokoj:' + r.id, aoT('Pokój') + ': ' + (r.name || r.id), m.start === 'pokoj:' + r.id)).join('')}</select><div class="aohsh">Otwiera się po wczytaniu dashboardu.</div></div></div>`; },
  _aHhDockH(D, V, no, hk) {
    const L0 = ['lights', 'Światła (menu)', 'mdi:lightbulb-group-outline'], nm = (k) => k === 'lights' ? L0 : V.find((v) => v[0] === k) || [k, (PULSE_VIEWS[k] || [k])[0], (PULSE_VIEWS[k] || [0, 'mdi:help-circle-outline'])[1]], B = (q, i, x, lab, tx, dis) => `<button class="aohsx" data-hs="${hk}" data-q="${q}" data-i="${i}"${x} aria-label="${lab}"${dis ? ' disabled' : ''}>${tx}</button>`;
    return `<div class="aohsc"><b>Dock</b>${D.length ? `<div class="aohsl">${D.map((k, i) => { const v = nm(k); return `<div class="aohsi" style="cursor:default"><ha-icon icon="${esc(v[2])}"></ha-icon><b>${esc(v[1])}</b>${B('mv', i, ' data-d="-1"', 'W górę', '↑', !i)}${B('mv', i, ' data-d="1"', 'W dół', '↓', i >= D.length - 1)}${B('del', i, '', 'Usuń', '✕')}</div>`; }).join('')}</div><div class="aohsr"><select data-hf="add" data-hk="${hk}" data-lk="add"><option value="" selected>${esc(aoT('Dodaj ikonę…'))}</option>${[L0].concat(V).filter((v) => D.indexOf(v[0]) < 0 && !no(v[0])).map((v) => `<option value="${esc(v[0])}">${esc(aoT(v[1]))}</option>`).join('')}</select><button class="aohsb aohsx" data-hs="${hk}" data-q="shared">Wróć do wspólnego</button></div><div class="aohsm">Dom, Więcej i Ustawienia są w docku zawsze. Telefon pokazuje pierwsze ikony z listy.</div>` : `<div class="aohsm">Dock wspólny dla wszystkich.</div><div><button class="aohsb" data-hs="${hk}" data-q="own">Ułóż własny dock</button></div>`}</div>`; },
  /* --- Ustawienia -> Moje: kazdy uklada swoj dock, start i liste widokow --- */
  _aMeCfg() { const c = AO_CF.c && AO_CF.c.cfg, H = (c && c.household) || PC.household || {}, u = (this._hass.user || {}).id; return H[u] || {}; },
  _aMeD() { const u = (this._hass.user || {}).id; if (!this._aMy || this._aMy.u !== u) { const m = JSON.parse(JSON.stringify(this._aMeCfg())); this._aMy = {u, start: m.start || '', dock: m.dock || [], hide: m.hideMe || [], dirty: false, msg: ''}; } return this._aMy; },
  _aMeH() {
    if (!AO_CF.c || this._aShared()) return ''; this._aMeBind(); this._aCssOnce('aohscss', AOHS_CSS); const M = this._aMeD(), adm = !!(this._hass.user || {}).is_admin, a = this._aMeCfg().hide || [], gl = Array.isArray(PC.hideViews) ? PC.hideViews : [], V = this._aHhViews(adm).filter((v) => gl.indexOf(v[0]) < 0 && a.indexOf(v[0]) < 0), no = (k) => M.hide.indexOf(k) >= 0, SW = 'style="width:20px;height:20px;flex:none"';
    return aoHsVc(`<div class="aohs" id="usme"><div class="aohsc">${this._aHhStartH({start: M.start}, V, PC.rooms, no, 'me')}</div>${this._aHhDockH(M.dock, V, no, 'me')}
      <div class="aohsc"><b>Widoki</b><div class="aohsm">Odznacz to, czego nie używasz – zniknie z Twojego menu i docka.</div><div class="aohsl">${V.map((v) => `<label class="aohsi"><ha-icon icon="${esc(v[2])}"></ha-icon><b>${esc(v[1])}</b><input type="checkbox" ${SW} data-hf="${esc(v[0])}" data-hk="me" data-lk="view"${no(v[0]) ? '' : ' checked'}></label>`).join('')}</div></div></div>`); },
  _aUsHh(fresh) {   /* Ustawienia -> Domownicy: formularz w prawej kolumnie; po przerysowaniu widoku wraca ten sam element (z niezapisanymi zmianami) */
    const vb = this.shadowRoot.getElementById('vb'), p = vb && vb.querySelector('#ushh'), H = this._aHs; if (!p || this._usT !== 'h') return;
    if (H && H.inl && H.el === p) return; if (H && H.inl && (H.dirty || !fresh)) { p.replaceWith(H.el); this._aHsDraw(); } else this._aHsMount(p, true); },
  _aUsHhBar() {
    const H = this._aHs, el = H && (H.inl ? this.shadowRoot.querySelector('#vb .usact.h') : H.el.querySelector('.usact.d')); if (!el) return; const m = (H.d.household || {})[H.hh] || {}, B = (q, ic, n, dis, c) => `<button class="vc gl${c || ''}" data-hs="${q}" data-q="${q}"${dis ? ' disabled' : ''}><ha-icon icon="${ic}"></ha-icon><span>${n}</span></button>`;
    el.classList.toggle('dirty', !!H.dirty); el.innerHTML = aoIc(`<p>${esc(H.msg || aoT(H.dirty ? 'Niezapisane zmiany' : 'Bez zmian'))}</p>${B('save', 'mdi:check', 'Zapisz', H.busy || !H.dirty, ' pri')}${B('undo', 'mdi:close', 'Anuluj', H.busy || !H.dirty)}${H.inl && H.hh ? B('def', 'mdi:backup-restore', 'Domyślnie', H.busy || !(m.start || (m.dock || []).length || (m.hide || []).length)) : ''}`); this._aIcH();
    if (H.inl) el.onclick = (e) => { const b = e.target.closest('[data-q]'); if (!b || b.disabled) return; const q = b.dataset.q; if (q !== 'def') { this._aHsAct(q, b.dataset); return; } H.msg = ''; ['start', 'dock', 'hide'].forEach((k) => this._aHhPut(H.hh, k, null)); this._aHsDraw(); }; },   /* domyslnie: wspolny start, dock i widoki; prawa konta bez zmian */
  _aMeBar() {   /* Zapisz / Anuluj / Domyslnie pod menu dzialow; domyslnie = ustawienia wspolne, tez do zapisania */
    const M = this._aMeD(), off = AO_AS || M.busy, B = (q, ic, n, dis, c) => `<button class="vc gl${c || ''}" data-hs="me" data-q="${q}"${dis ? ' disabled' : ''}><ha-icon icon="${ic}"></ha-icon><span>${n}</span></button>`;
    return `<div class="usact m${M.dirty ? ' dirty' : ''}"><p>${esc(AO_AS ? aoT('Podgląd – zapisać może tylko ta osoba') : M.msg || aoT(M.dirty ? 'Niezapisane zmiany' : 'Zapisane na Twoim koncie, działa na każdym urządzeniu'))}</p>${B('save', 'mdi:check', 'Zapisz', off || !M.dirty, ' pri')}${B('undo', 'mdi:close', 'Anuluj', off || !M.dirty)}${B('def', 'mdi:backup-restore', 'Domyślnie', off || !(M.start || M.dock.length || M.hide.length))}</div>`; },
  _aMeBind() {
    if (this._aMeL) return; this._aMeL = 1; const R = this.shadowRoot, go = () => { this._pg.vb = null; this._pVRender(true); };
    R.addEventListener('change', (e) => { const f = e.target.closest && e.target.closest('#usme [data-hk="me"]'); if (!f) return; const M = this._aMeD(), was = JSON.stringify([M.start, M.dock, M.hide]), q = f.dataset.lk, k = f.dataset.hf;
      if (q === 'start') M.start = f.value; else if (q === 'add') { if (f.value) M.dock.push(f.value); } else if (q === 'view') { M.hide = M.hide.filter((x) => x !== k); if (!f.checked) { M.hide.push(k); M.dock = M.dock.filter((x) => x !== k); if (M.start === k) M.start = ''; } }
      if (JSON.stringify([M.start, M.dock, M.hide]) !== was) { M.dirty = true; M.msg = ''; go(); } });
    R.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('#usme [data-hs="me"], .usact [data-hs="me"]'); if (!b || b.disabled) return; e.stopPropagation(); const M = this._aMeD(), q = b.dataset.q, i = +b.dataset.i, D = M.dock;
      if (q === 'save') { this._aMeSave(); return; } if (q === 'undo') { this._aMy = null; go(); return; }
      if (q === 'def') { M.start = ''; M.dock = []; M.hide = []; } else if (q === 'own') { const V = this._aHhViews(!!(this._hass.user || {}).is_admin).map((x) => x[0]); M.dock = this._pDockIds().filter((x) => x === 'lights' || (V.indexOf(x) >= 0 && M.hide.indexOf(x) < 0)); if (!M.dock.length) M.dock = ['lights']; } else if (q === 'shared') M.dock = []; else if (q === 'del') D.splice(i, 1); else if (q === 'mv') { const j = i + +b.dataset.d; if (j < 0 || j >= D.length) return; [D[i], D[j]] = [D[j], D[i]]; }
      M.dirty = true; M.msg = ''; go(); }, true); },
  _aMeSave() {
    const M = this._aMeD(), go = () => { if (this._vw && this._vw.k === 'ustawienia') { this._pg.vb = null; this._pVRender(true); } }; if (M.busy || AO_AS) return; M.busy = 1; M.msg = aoT('Zapisuję…'); go();
    this._hass.callWS({type: 'aurora_one/household/me', dashboard: AO_CF.dash || aoCfgDash(), start: M.start, dock: M.dock, hide: M.hide}).then((r) => { const u = M.u; this._aMy = null; const P = (o) => { if (!o) return; const H = Object.assign({}, o.household || {}); if (r.me && Object.keys(r.me).length) H[u] = r.me; else delete H[u]; o.household = H; }; P(this._pcOwn); if (AO_CF.c) P(AO_CF.c.cfg); this._pg.bnav = null; this._pDk = null; this._pDockBuild(); this._pRender(); this._pToast('Zapisano Twoje ustawienia'); go(); })
      .catch((e) => { M.busy = 0; M.msg = e && e.code === 'unknown_command' ? aoT('zrestartuj Home Assistanta po aktualizacji Aurora One') : aoT('Nie udało się zapisać') + ': ' + ((e && e.message) || e); go(); }); },
  _aHhH(d) {
    this._aHhLoad(); const H = this._aHs, U = this._aHhU, A = d.household || {}; if (!U) return '<div class="aohsc"><div class="aohsm">Wczytuję…</div></div>'; const x = U.find((y) => y.id === H.hh);
    if (!x) return `<div class="aohsc"><div class="aohsm">Każde konto Home Assistanta może mieć własne menu, dock i stronę startową. Osoba bez zmian widzi dashboard wspólny. Konta i hasła zmienisz w Home Assistancie.</div><div class="aohsl">${U.map((y) => { const m = A[y.id] || {}, s = []; if ((m.hide || []).length) s.push(aoT('ukryte widoki') + ': ' + m.hide.length); if ((m.dock || []).length) s.push(aoT('własny dock')); if (m.start) s.push(aoT('własny start')); if (m.edit && !y.adm) s.push(aoT('układa dashboard')); if (m.shared) s.push(aoT('wspólny ekran'));
      return `<div class="aohsi" data-hs="hh" data-q="open" data-v="${esc(y.id)}"><ha-icon icon="${y.adm ? 'mdi:shield-account-outline' : 'mdi:account-outline'}"></ha-icon><b data-notr>${esc(y.n)}</b><small>${esc(s.join(' · ') || aoT('bez zmian'))}</small><ha-icon icon="mdi:chevron-right"></ha-icon></div>`; }).join('') || '<div class="aohsm">Nie udało się wczytać kont.</div>'}</div></div>`;
    const m = A[x.id] || {}, V = this._aHhViews(x.adm), hid = m.hide || [], gl = Array.isArray(d.hideViews) ? d.hideViews : [];
    const SW = 'style="width:20px;height:20px;flex:none"', no = (k) => gl.indexOf(k) >= 0 || hid.indexOf(k) >= 0;
    return `<div class="aohsc"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button class="aohsb" data-hs="hh" data-q="back">← Domownicy</button><b style="flex:1" data-notr>${esc(x.n)}</b><button class="aohsb aohsp" data-hs="hh" data-q="as"${H.dirty ? ' disabled' : ''}><ha-icon icon="mdi:eye-outline"></ha-icon>Zobacz jako ta osoba</button></div>${H.dirty ? '<div class="aohsm">Podgląd będzie dostępny po zapisaniu zmian.</div>' : ''}
      ${this._aHhStartH(m, V, d.rooms, no, 'hh')}
      ${x.adm ? '<div class="aohsm">Administrator zawsze może zmieniać układ.</div>' : `<label class="aohsi"><ha-icon icon="mdi:pencil-outline"></ha-icon><b>Może zmieniać układ</b><small>wspólny dla wszystkich; daj to prawo zaufanej osobie</small><input type="checkbox" ${SW} data-hf="edit" data-hk="hh" data-lk="edit"${m.edit ? ' checked' : ''}></label>`}
      <label class="aohsi"><ha-icon icon="mdi:tablet-dashboard"></ha-icon><b>Wspólny ekran</b><small>np. tablet na ścianie: w Ustawieniach tylko wygląd i to urządzenie</small><input type="checkbox" ${SW} data-hf="shared" data-hk="hh" data-lk="shared"${m.shared ? ' checked' : ''}></label></div>
      ${this._aHhDockH(m.dock || [], V, no, 'hh')}
      <div class="aohsc"><b>Widoki</b><div class="aohsm">Odznaczony widok znika tej osobie z menu, docka i wyszukiwarki. To porządek, nie zabezpieczenie: kafelki nadal go otwierają, a uprawnienia ustala Home Assistant.</div><div class="aohsl">${V.map((v) => { const g = gl.indexOf(v[0]) >= 0; return `<label class="aohsi"${g ? ' style="opacity:.6"' : ''}><ha-icon icon="${esc(v[2])}"></ha-icon><b>${esc(v[1])}</b><small>${g ? 'ukryty dla wszystkich' : (m.hideMe || []).indexOf(v[0]) >= 0 ? 'ukryty przez tę osobę' : ''}</small><input type="checkbox" ${SW} ${g ? 'disabled' : `data-hf="${esc(v[0])}" data-hk="hh" data-lk="view"`}${!g && hid.indexOf(v[0]) < 0 ? ' checked' : ''}></label>`; }).join('')}</div></div>`; },
});

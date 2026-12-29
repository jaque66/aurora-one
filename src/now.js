/* ===== Aurora One 2.2: kafelek „Na teraz” (alarmy = waski pasek nad kafelkami) – zawartosc dobierana sama do pory dnia, obecnosci i tego, co sie dzieje w domu =====
   Kafelek pokazuje 1-4 zwykle kafelki. Kolejnosc: sprawy biezace (alarm, minutnik, mecz, muzyka, sprzatanie), potem lista dla pory dnia.
   Spokojnie: ta sama pora = zmiana najwyzej co 5 min i nigdy w ciagu 20 s od dotkniecia; wyjatek: alarm. Reszta ukladu sie nie rusza.
   Na urzadzeniu (localStorage aone_now): {off: 1} = staly zestaw, {pin: {<kafelek>: [typy]}} = przypiety zestaw. */
const AO_NOW_K = {alerts: 'Alarmy', timers: 'Minutniki', sport: 'Piłka nożna', nba: 'Koszykówka NBA', media: 'Media', vac: 'Odkurzacz', weather: 'Pogoda', school: 'Szkoła', cal: 'Kalendarz', lights: 'Światła', todo: 'Lista zadań', alarm: 'Alarm', camera: 'Kamera', covers: 'Zasłony i bramy', thermo: 'Termostat', energy: 'Energia', air: 'Powietrze', fuel: 'Paliwa', people: 'Domownicy'};
const AO_NOW_M = {   /* pora: [nazwa, ikona, kolejnosc] */
  morning: ['Poranek', 'mdi:weather-sunset-up', ['weather', 'school', 'cal', 'fuel', 'todo', 'thermo']], day: ['W ciągu dnia', 'mdi:white-balance-sunny', ['cal', 'weather', 'todo', 'energy', 'air', 'lights']],
  evening: ['Wieczór', 'mdi:weather-sunset-down', ['lights', 'media', 'cal', 'thermo', 'weather', 'covers']], night: ['Noc', 'mdi:weather-night', ['lights', 'alarm', 'covers', 'weather', 'thermo']],
  away: ['Nikogo w domu', 'mdi:home-export-outline', ['alarm', 'camera', 'vac', 'lights', 'energy', 'weather']]};
const AO_NOW_FIX = ['weather', 'cal', 'lights', 'media', 'todo', 'air'];   /* automat wylaczony: staly zestaw */
const AO_NOW_CSS = `.so-k.st-now { background: none !important; border: 0 !important; box-shadow: none !important; padding: 0 !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; display: flex; flex-direction: column; gap: 8px; min-height: 0; overflow: hidden; }
.st-now > .nwh { flex: none; display: flex; align-items: center; gap: 8px; height: 28px; padding: 0 4px; font-size: 13px; color: var(--s-ink, inherit); } .st-now > .nwh ha-icon, .st-now > .nwh ao-i { --mdc-icon-size: 18px; flex: none; } .st-now > .nwh b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.st-now > .nwh button { flex: none; width: 34px; height: 28px; display: grid; place-items: center; border: 0; border-radius: 10px; background: transparent; color: inherit; opacity: .6; cursor: pointer; } .st-now > .nwh button.on { opacity: 1; background: var(--s-soft, rgba(127,127,127,.18)); }
.st-now .st-cvr { flex-wrap: wrap; } #root.sto .st-now .st-cvr > span { flex: 1 1 60%; }   /* waska komorka: przyciski rolety pod nazwa */
.st-now > .nwal { flex: none; height: 68px; } .st-now > .nwal > .so-k { height: 100%; box-sizing: border-box; }
.st-now > .nwg { flex: 1; min-height: 0; display: grid; gap: 12px; grid-template-columns: repeat(var(--nwc, 1), minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); } .st-now > .nwg > .st { min-width: 0; min-height: 0; position: relative; display: flex; flex-direction: column; } .st-now > .nwg > .st > .so-k { flex: 1; min-height: 0; height: 100%; box-sizing: border-box; }
#root:not(.lite) .st-now > .nwg.nwa > .st { animation: nwin .45s ease both; } @keyframes nwin { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } } @media (prefers-reduced-motion: reduce) { .st-now > .nwg.nwa > .st { animation: none !important; } }`;

Object.assign(AuroraOneCard.prototype, {
  _aNowD() { return new Date(); },
  _aNowG() { try { const o = JSON.parse(localStorage.getItem('aone_now') || 'null'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } },
  _aNowS(o) { try { localStorage.setItem('aone_now', JSON.stringify(o)); } catch (e) { /* ignore */ } this._nowC = {}; if (this._pg) this._pg.bento = null; this._pRender(); if (this._vw) this._pVRender(true); },
  _aNowHas() { try { const C = this._pStoCfg() || {}, h = (T) => Object.values(T || {}).some((x) => x && x.t === 'now'); return h(C.tiles) || Object.values(C.views || {}).some((v) => v && h(v.tiles)); } catch (e) { return false; } },
  _aNowMom(p) {   /* biezaca pora */
    const st = this._hass.states; if (p.away !== false) { const L = Object.keys(st).filter((e) => e.startsWith('person.') && this._aVis(e)); if (L.length && L.every((e) => !this._aAtHome(st[e]) && ['unknown', 'unavailable'].indexOf(st[e].state) < 0)) return 'away'; }
    const d = this._aNowD(), h = d.getHours() + d.getMinutes() / 60, g = (k, v) => { const x = parseFloat(p[k]); return isNaN(x) ? v : x; }, S = [['morning', g('hm', 6)], ['day', g('hd', 9)], ['evening', g('he', 16)], ['night', g('hn', 22)]].sort((a, b) => a[1] - b[1]);
    let m = S[S.length - 1][0]; S.forEach((x) => { if (h >= x[1]) m = x[0]; }); return m; },
  _aNowAv(p, P) {   /* dostepne kafelki: typ -> wlasciwosci (null = brak danych w tym domu) i sprawy biezace */
    const st = this._hass.states, K = Object.keys(st), f = (d) => K.filter((e) => e.startsWith(d + '.') && this._aVis(e)), has = (a) => Array.isArray(a) && a.length > 0, A = {}, now = [], t = (fn) => { try { return fn(); } catch (e) { return null; } }, ex = (e) => !!(e && st[e]);
    if (t(() => this._issues().some((x) => x.sev >= 2 && ['SYSTEM', 'POGODA'].indexOf(x.cat) < 0))) { A.alerts = {}; now.push('alerts'); }
    if (f('timer').some((e) => st[e].state === 'active')) { A.timers = {}; now.push('timers'); }
    if (PC.sport && PC.sport.fb && this._spLoad) { t(() => this._spLoad('pilka')); if (this._spLive('pilka')) { A.sport = {}; now.push('sport'); } } if (PC.sport && PC.sport.nba && this._spLoad) { t(() => this._spLoad('nba')); if (this._spLive('nba')) { A.nba = {}; now.push('nba'); } }
    { const M = f('media_player').filter((e) => !/browser_mod/i.test(e)); if (M.length) A.media = {auto: true}; if (M.some((e) => st[e].state === 'playing')) now.push('media'); }
    { const V = t(() => this._pVacs()) || []; if (V.length) A.vac = {}; if (V.some((e) => ['cleaning', 'returning', 'error'].indexOf(this._s(e)) >= 0)) now.push('vac'); }
    if (ex(PC.out && PC.out.weather)) A.weather = {fc: 'h'}; if (P && P.sk) { const wd = this._aNowD().getDay(); if (wd > 0 && wd < 6) A.school = {}; } if (has(PC.cal)) A.cal = {};
    if (has(PC.lightsOff) || has(this._pLP)) A.lights = {}; { const e = p.td || f('todo')[0]; if (ex(e)) A.todo = {e}; } { const e = f('alarm_control_panel')[0]; if (e) A.alarm = {e}; } { const e = p.cam || f('camera')[0]; if (ex(e)) A.camera = {e}; }
    if (has(t(() => this._pCovers()))) A.covers = {}; { const c = t(() => this._pClimates()) || []; if (c.length) A.thermo = {e: c[0]}; } if (t(() => this._pEnCfg())) A.energy = {}; if (ex(PC.pm)) A.air = {}; if (has(PC.fuel)) A.fuel = {}; if (f('person').length) A.people = {};
    (Array.isArray(p.hide) ? p.hide : []).forEach((k) => { delete A[k]; }); return {A, now: now.filter((k) => A[k])}; },
  _aNowN(id, p, al) {   /* ile kafelkow sie zmiesci: [liczba, kolumny] */
    const cnt = Math.max(1, Math.min(4, +p.cnt || 3)), dk = this._pStoKey(), C = this._pStoCfg() || {}, all = [C].concat(Object.values(C.views || {})), V = all.find((x) => x && x.tiles && x.tiles[id] && x[dk] && x[dk].pos && x[dk].pos[id]); if (!V) return [cnt, cnt];
    const b = V[dk].pos[id], U = this._aCqU(), w = b.w * U[0] - 12, h = b.h * U[1] - (p.head === false ? 12 : 48) - (al ? 80 : 0), cols = Math.max(1, Math.floor((w + 12) / 232)), rows = Math.max(1, Math.floor((h + 12) / 132)), n0 = Math.min(cnt, cols * rows), n = n0 === 4 && cols === 3 && rows < 2 ? 3 : n0; return [n, n === 4 && cols === 3 ? 2 : Math.min(n, cols), w, h]; },   /* cztery przy trzech kolumnach: 2 x 2 */
  _aNowPick(id, p, P) {   /* zestaw na teraz: {m, L, why, A, pin, off} */
    const G = this._aNowG(), X = this._aNowAv(p, P), A = X.A, al = X.now[0] === 'alerts', n = this._aNowN(id, p, al), off = !!G.off || p.auto === false, m = this._aNowMom(p), pin = (G.pin || {})[id];
    const cut = (L) => L.filter((k, i) => k !== 'alerts' && A[k] && L.indexOf(k) === i).slice(0, n[0]);
    if (Array.isArray(pin)) return {m, L: cut(pin.concat(AO_NOW_FIX)), A, n, al, pin: true, off}; if (off) return {m, L: cut(AO_NOW_FIX.concat(Object.keys(A))), A, n, al, off};
    const want = cut(X.now.concat(AO_NOW_M[m][2], AO_NOW_FIX)), C = this._nowC || (this._nowC = {}), c = C[id], t = Date.now();
    if (c && c.n === n[0] && !this._stEd && c.L.every((k) => A[k])) { const same = c.L.join() === want.join(); if (same) c.m = m; else if ((t - (this._nowTch || 0) < 20000 || (c.m === m && t - c.t < 300000))) return {m: c.m, L: c.L, A, n, al}; }
    const chg = !!c && c.L.join() !== want.join(); if (!c || chg || c.n !== n[0]) C[id] = {m, L: want, n: n[0], t}; return {m, L: want, A, n, al, chg}; },
  _aNowTile(id, p, P, X, o) {
    const R = this.shadowRoot; if (R && !R.getElementById('aonowcss')) { const s = document.createElement('style'); s.id = 'aonowcss'; s.textContent = AO_NOW_CSS; R.appendChild(s); }
    const q = this._aNowPick(id, p, P), M = AO_NOW_M[q.m]; if (!q.L.length && !q.al) return '<div class="so-k so-em">Brak danych do pokazania – uzupełnij Ustawienia domu</div>';
    const [n, cols, w, h] = q.n, nc = Math.max(1, Math.min(cols, q.L.length)), nr = Math.ceil(q.L.length / nc), cw = w ? (w - 12 * (nc - 1)) / nc : 0, ch = h ? (h - 12 * (nr - 1)) / nr : 0; void n;
    const cells = q.L.map((k) => { let x = ''; try { x = this._pStoT(id + '~' + k, k, q.A[k], P, X, o); } catch (e) { x = ''; } const CQ = this._aCqA(cw, ch, true); return x ? `<div class="st st-${k} st-in${CQ[0]}" style="${CQ[1]}">${x}</div>` : ''; }).join('');
    const ttl = p.n || (q.off && !q.pin ? 'Stały zestaw' : q.pin ? 'Przypięte' : M[0]), ic = q.pin ? 'mdi:pin' : q.off ? 'mdi:view-grid-outline' : M[1];
    return `<div class="so-k st-now">${p.head === false ? '' : `<div class="nwh"><ha-icon icon="${ic}"></ha-icon><b>${esc(ttl)}</b>${q.off && !q.pin ? '' : `<button class="${q.pin ? 'on' : ''}" data-a="nowpin" data-id="${esc(id)}" data-l="${q.L.join(',')}" title="${q.pin ? 'Odepnij – dobieraj automatycznie' : 'Przypnij ten zestaw'}" aria-label="${q.pin ? 'Odepnij – dobieraj automatycznie' : 'Przypnij ten zestaw'}"><ha-icon icon="${q.pin ? 'mdi:pin-off-outline' : 'mdi:pin-outline'}"></ha-icon></button>`}</div>`}${q.al ? `<div class="st st-alerts st-in nwal${this._aCqA(w || 400, 68, true)[0]}" style="${this._aCqA(w || 400, 68, true)[1]}">${this._pStoT(id + '~al', 'alerts', {}, P, X, o)}</div>` : ''}<div class="nwg${q.chg ? ' nwa' : ''}" style="--nwc:${nc}">${cells}</div></div>`; },
  _aNowAct(a, b) {
    const G = this._aNowG(); if (a === 'nowoff') { if (G.off) delete G.off; else G.off = 1; this._aNowS(G); this._pToast(aoT(G.off ? 'Na teraz: stały zestaw' : 'Na teraz: dobór automatyczny')); return; }
    if (a === 'nowpin') { const id = b.dataset.id, P = G.pin || (G.pin = {}), was = !!P[id]; if (was) delete P[id]; else P[id] = (b.dataset.l || '').split(','); if (!Object.keys(P).length) delete G.pin; this._aNowS(G); this._pToast(aoT(was ? 'Odpięto – zawartość dobiera się sama' : 'Przypięto ten zestaw na tym urządzeniu')); } },
  _aNowRow() { if (!this._aNowHas()) return ''; const on = !this._aNowG().off; return `<button class="row${on ? ' on' : ''}" data-a="nowoff" style="margin-top:8px"><ha-icon icon="mdi:auto-fix"></ha-icon><div><b>Na teraz – automatyczny dobór</b><small>kafelek „Na teraz” zmienia zawartość wg pory dnia i obecności; wyłączone = stały zestaw · dotyczy tego urządzenia</small></div><span class="sw"></span></button>`; },
});

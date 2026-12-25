/* ===== Aurora One 2.2: raport tygodnia (widok „tydzien” i kafelek „week”) =====
   Temperatury, wilgotnosc, PM2.5 i energia: statystyki HA (bez limitu dni). Swiatla i pralka: historia HA (domyslnie 10 dni),
   dlatego porownanie z poprzednim tygodniem pojawia sie tylko, gdy historia obejmuje caly porownywany okres. */
const AO_WK_CSS = `.wkr { display: grid; grid-template-columns: minmax(0, 1.3fr) repeat(3, minmax(0, 1fr)); gap: 6px 10px; align-items: center; padding: 9px 2px; font-size: 14px; } .wkr + .wkr { border-top: 1px solid rgba(127,127,127,.18); } .wkr.h { font-size: 11.5px; opacity: .7; padding-top: 0; }
.wkr > * { min-width: 0; overflow: hidden; text-overflow: ellipsis; } .wkr b { font-weight: 600; } .wkr small, .wkd { font-size: 12px; opacity: .75; white-space: nowrap; }
.wkk { display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); gap: 8px; } .wkk > div { min-width: 0; text-align: center; padding: 12px 6px; border-radius: 16px; background: rgba(127,127,127,.12); } .wkk b { display: block; font-size: 20px; font-weight: 600; white-space: nowrap; } .wkk small { display: block; font-size: 12px; opacity: .8; margin-top: 2px; }
.wkl { padding: 8px 2px; } .wkl > div { display: flex; gap: 10px; align-items: baseline; font-size: 14px; } .wkl > div > b { flex: 1; min-width: 0; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .wkl > i { display: block; height: 6px; border-radius: 6px; margin-top: 6px; background: rgba(127,127,127,.18); overflow: hidden; } .wkl > i > i { display: block; height: 100%; border-radius: 6px; background: var(--a, #67e8f9); }
.wkn { font-size: 12.5px; opacity: .75; margin-top: 10px; }
.so-k.st-wk { display: flex; flex-direction: column; min-height: 0; overflow: hidden; } .st-wk .wkk { flex: 1; min-height: 0; align-content: safe center; grid-template-columns: repeat(2, minmax(0, 1fr)); } .st-wk .wkk > div { padding: 7px 4px; } .st-wk .wkk b { font-size: 17px; } .st-wk .wkk small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`;

Object.assign(AuroraOneCard.prototype, {
  _aCssOnce(id, css) { const R = this.shadowRoot; if (R && !R.getElementById(id)) { const s = document.createElement('style'); s.id = id; s.textContent = css; R.appendChild(s); } },
  _aWkMon(off) { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7 + 7 * off); return x; },
  _aWkSpan(off) {   /* [poczatek, koniec, poczatek poprzedniego, koniec porownywanego odcinka poprzedniego] */
    const a = this._aWkMon(off), b = off ? this._aWkMon(off + 1) : new Date(), p = this._aWkMon(off - 1); return [+a, +b, +p, off ? +a : Math.min(+a, +p + (b - a))]; },
  _aWkOn(H, x, y) {   /* ms wlaczenia w odcinku [x, y] */
    let s = 0; (H || []).forEach((r, i) => { if (r[1] !== 'on') return; const f = Math.max(r[0], x), t = Math.min(i + 1 < H.length ? H[i + 1][0] : y, y); if (t > f) s += t - f; }); return s; },
  _aWkRuns(H, x, y) { const idle = (PC.wash && PC.wash.idle) || ['power_off', 'off', 'idle', 'end', 'initial'], L = (H || []).filter((r) => r[1] !== 'unknown' && r[1] !== 'unavailable'); let n = 0; L.forEach((r, i) => { if (i && r[0] >= x && r[0] < y && idle.indexOf(r[1]) < 0 && idle.indexOf(L[i - 1][1]) >= 0) n++; }); return n; },
  _aWkLoad(off) {
    const C = this._wkC = this._wkC || {}, c = C[off]; if (c && (c.busy || Date.now() - c.t < (c.err ? 60000 : 900000))) return c; const N = C[off] = {d: c && c.d, busy: true, t: 0};
    (async () => {
      const [a, b, p, pe] = this._aWkSpan(off), iso = (x) => new Date(x).toISOString(), ws = (m) => this._hass.callWS(m), st = this._hass.states, R = (PC.rooms || []).filter((r) => r.t || r.h), D = {a, b, rooms: [], pm: null, en: null, lights: [], wash: null, from: 0};
      const ids = [...new Set(R.reduce((l, r) => l.concat([r.t, r.h]), [PC.pm]).filter((e) => e && st[e]))], LT = (this._pLP || []).filter((x) => st[x[0]] && /^(light|switch)\./.test(x[0])), hi = [...new Set(LT.map((x) => x[0]).concat(PC.wash && PC.wash.status && st[PC.wash.status] ? [PC.wash.status] : []))];
      const energy = async () => { const pr = await ws({type: 'energy/get_prefs'}).catch(() => null), g = []; ((pr && pr.energy_sources) || []).forEach((s) => { if (s.type === 'grid') (s.flow_from || [s]).forEach((f) => { if (f && f.stat_energy_from) g.push(f.stat_energy_from); }); }); if (!g.length) return null; return ws({type: 'recorder/statistics_during_period', start_time: iso(p), end_time: iso(b), statistic_ids: g, period: 'hour', types: ['change'], units: {energy: 'kWh'}}); };
      const [S, E, H] = await Promise.all([ids.length ? ws({type: 'recorder/statistics_during_period', start_time: iso(p), end_time: iso(b), statistic_ids: ids, period: 'day', types: ['mean', 'min', 'max']}) : {}, energy().catch(() => null), hi.length ? ws({type: 'history/history_during_period', start_time: iso(p), end_time: iso(b), entity_ids: hi, minimal_response: true, no_attributes: true, significant_changes_only: false, include_start_time_state: true}) : {}]);
      const agg = (e) => { const f = (x, y) => { const L = ((S || {})[e] || []).filter((q) => +new Date(q.start) >= x && +new Date(q.start) < y && q.mean != null); return L.length ? {v: L.reduce((s, q) => s + q.mean, 0) / L.length, lo: Math.min(...L.map((q) => q.min)), hi: Math.max(...L.map((q) => q.max))} : null; }, c1 = e && f(a, b); return c1 ? Object.assign(c1, {p: (f(p, pe) || {}).v}) : null; };
      D.rooms = R.map((r) => ({n: r.name, t: agg(r.t), h: agg(r.h)})).filter((r) => r.t || r.h); D.pm = agg(PC.pm);
      if (E) { const sum = (x, y) => { let n = 0, s = 0; Object.values(E).forEach((L) => L.forEach((q) => { const t = +new Date(q.start); if (t >= x && t < y && q.change != null) { s += q.change; n++; } })); return n ? s : null; }; const v = sum(a, b); if (v !== null) D.en = {v, p: sum(p, pe)}; }
      const T = {}; let first = Infinity; hi.forEach((e) => { T[e] = ((H || {})[e] || []).map((q) => [q.lu !== undefined || q.lc !== undefined ? (q.lc || q.lu) * 1000 : +new Date(q.last_changed || q.last_updated), q.s !== undefined ? q.s : q.state]); if (T[e].length) first = Math.min(first, T[e][0][0]); });
      const full = first <= p + 3600000; if (first > a + 3600000 && first < Infinity) D.from = first; D.full = full;
      D.lights = LT.map((x) => ({n: x[1], r: x[3] || '', v: this._aWkOn(T[x[0]], a, b), p: full ? this._aWkOn(T[x[0]], p, pe) : null})).filter((x) => x.v >= 60000).sort((x, y) => y.v - x.v); D.lsum = LT.length && first < Infinity ? {v: D.lights.reduce((s, x) => s + x.v, 0), p: full ? LT.reduce((s, x) => s + this._aWkOn(T[x[0]], p, pe), 0) : null} : null;
      if (PC.wash && T[PC.wash.status] && T[PC.wash.status].length) D.wash = {v: this._aWkRuns(T[PC.wash.status], a, b), p: full ? this._aWkRuns(T[PC.wash.status], p, pe) : null};
      C[off] = {d: D, t: Date.now()};
    })().catch((e) => { C[off] = {d: N.d, t: Date.now(), err: String((e && e.message) || e)}; }).then(() => { if (this._vw && this._vw.k === 'tydzien') this._pVRender(); if (this._wkT && this._pg) { this._pg.bento = null; this._pRender(); } });
    return N; },
  _aWkF(v, d) { return v.toFixed(d).replace('.', AO_LNG === 'en' ? '.' : ','); },
  _aWkH(ms) { const m = Math.round(ms / 60000); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m < 6000 && m % 60 ? ' ' + m % 60 + ' min' : ''); },
  _aWkD(v, p, f, z) { if (p === null || p === undefined) return ''; const d = v - p; return `<span class="wkd">${Math.abs(d) < z ? '= bez zmian' : (d > 0 ? '▲ ' : '▼ ') + f(Math.abs(d))}</span>`; },   /* zmiana wzgledem poprzedniego tygodnia */
  _aWkBat() { const low = PC.batLow || 30; return (PC.bats || []).map((e) => ({n: String(((this._hass.states[e] || {}).attributes || {}).friendly_name || e).replace(/\s*(bateria|battery|poziom baterii)\s*$/i, ''), v: this._n(e)})).filter((x) => x.v !== null && x.v <= low).sort((x, y) => x.v - y.v); },
  _aWkK(D) {   /* najwazniejsze liczby: [wartosc, opis, zmiana] */
    const T = D.rooms.filter((r) => r.t), avg = (k) => T.reduce((s, r) => s + r.t[k], 0) / T.length, f1 = (u) => (x) => this._aWkF(x, 1) + u, K = [];
    if (T.length) K.push([f1('°')(avg('v')), 'średnia temperatura', T.every((r) => r.t.p !== undefined) ? this._aWkD(avg('v'), avg('p'), f1('°'), .05) : '']);
    if (D.en) K.push([f1(' kWh')(D.en.v), 'energia z sieci', this._aWkD(D.en.v, D.en.p, f1(' kWh'), .05)]);
    if (D.lsum) K.push([Math.round(D.lsum.v / 3600000) + ' h', 'światła łącznie', this._aWkD(D.lsum.v, D.lsum.p, (x) => Math.round(x / 3600000) + ' h', 1800000)]);
    if (D.wash) K.push([String(D.wash.v), 'prania', this._aWkD(D.wash.v, D.wash.p, String, .5)]);
    if (D.pm) K.push([this._aWkF(D.pm.v, 0), 'średnie PM2.5', this._aWkD(D.pm.v, D.pm.p, (x) => this._aWkF(x, 0), .5)]);
    if ((PC.bats || []).length) K.push([String(this._aWkBat().length), 'słabe baterie', '']); return K; },
  _aWkTile(p, nm) { this._aCssOnce('aowkcss', AO_WK_CSS); this._wkT = 1; const c = this._aWkLoad(0), h = nm('Raport tygodnia', `<a data-a="go" data-go="tydzien">${aoT('Więcej')} ›</a>`);
    if (!c.d) return `<div class="so-k st-wk">${h}<div class="empty">${c.err ? 'Nie udało się wczytać raportu' : 'Zbieram dane…'}</div></div>`;
    return `<div class="so-k st-wk">${h}<div class="wkk">${this._aWkK(c.d).slice(0, 4).map((k) => `<div><b>${k[0]}</b><small>${k[1]}</small>${k[2]}</div>`).join('')}</div></div>`; },
  _vw_tydzien() {
    this._aCssOnce('aowkcss', AO_WK_CSS); const off = this._wkOff || 0, c = this._aWkLoad(off), D = c.d, dm = (x) => { const d = new Date(x); return d.getDate() + '.' + String(d.getMonth() + 1).padStart(2, '0'); }, S = this._aWkSpan(off);
    const tabs = `<div class="tabs">${[[0, 'Ten tydzień'], [-1, 'Poprzedni tydzień']].map((x) => `<button class="${off === x[0] ? 'on' : ''}" data-a="wkoff" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`;
    if (!D) return tabs + `<div class="vc gl"><div class="empty">${c.err ? 'Nie udało się wczytać raportu' : 'Zbieram dane…'}</div></div>`;
    const f1 = (u) => (x) => this._aWkF(x, 1) + u, f0 = (u) => (x) => this._aWkF(x, 0) + u, mx = D.lights.length ? D.lights[0].v : 1, B = this._aWkBat();
    let h = tabs + `<div class="vc gl"><h4>${dm(S[0])} – ${dm(S[1] - 1)}</h4><div class="wkk">${this._aWkK(D).map((k) => `<div><b>${k[0]}</b><small>${k[1]}</small>${k[2]}</div>`).join('')}</div><div class="wkn">${off ? 'Strzałki: zmiana względem tygodnia wcześniej.' : 'Strzałki: zmiana względem tych samych dni poprzedniego tygodnia.'}</div></div>`;
    if (D.rooms.length) h += `<div class="vc gl"><h4>Temperatura i wilgotność</h4><div class="wkr h"><span>Pokój</span><span>Średnio</span><span>Od – do</span><span>Wilgotność</span></div>${D.rooms.map((r) => `<div class="wkr"><b>${esc(r.n)}</b><span>${r.t ? `<b>${f1('°')(r.t.v)}</b><br>${this._aWkD(r.t.v, r.t.p, f1('°'), .05)}` : '—'}</span><span>${r.t ? f0('°')(r.t.lo) + ' – ' + f0('°')(r.t.hi) : '—'}</span><span>${r.h ? `<b>${f0('%')(r.h.v)}</b><br>${this._aWkD(r.h.v, r.h.p, f0('%'), .5)}` : '—'}</span></div>`).join('')}</div>`;
    if (D.lsum) h += `<div class="vc gl"><h4>Najdłużej włączone</h4>${D.lights.slice(0, 8).map((x) => `<div class="wkl"><div><b>${esc(x.n)}${x.r ? ` <small style="opacity:.7">· ${esc(x.r)}</small>` : ''}</b><span>${this._aWkH(x.v)}</span>${this._aWkD(x.v, x.p, (q) => this._aWkH(q), 300000)}</div><i><i style="width:${Math.max(2, Math.round(x.v / mx * 100))}%"></i></i></div>`).join('') || '<div class="empty">Nic nie było włączone</div>'}${D.from ? `<div class="wkn">Historia w Home Assistant sięga od ${dm(D.from)}, wcześniejszych dni brakuje w wyniku.</div>` : !D.full ? '<div class="wkn">Bez porównania: historia w Home Assistant nie obejmuje całego poprzedniego tygodnia.</div>' : ''}</div>`;
    if ((PC.bats || []).length) h += `<div class="vc gl"><h4>Słabe baterie</h4>${B.length ? B.map((x) => `<div class="wkl"><div><b>${esc(x.n)}</b><span>${Math.round(x.v)}%</span></div></div>`).join('') : '<div class="empty">Wszystkie baterie w porządku</div>'}</div>`;
    return h; }
});

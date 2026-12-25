/* ===== Aurora One 2.2: punkty dzieci za obowiazki (widok Zadania i kafelek „kid”) =====
   Dziecko = lista zadan todo.zadania_<imie>. Zgloszony obowiazek ma opis od ⏳ (jak w Aurora Guard); rodzic potwierdza go w Zadaniach,
   punkty nalicza integracja (kids.py) i tylko dla kont rodzicow. Dashboard dla dziecka: kidcard.js. */
const AO_KID_CSS = `.kdp { margin-left: auto; flex: none; text-align: center; padding: 8px 16px; border-radius: 18px; background: rgba(127,127,127,.16); } #vw .kdp b { display: block; font-size: 24px; line-height: 1.15; font-weight: 700; } #vw .kdp small { display: block; font-size: 12px; opacity: .85; }
.kdv { flex: none; margin-left: auto; min-width: 54px; min-height: 40px; padding: 0 10px; border: 0; border-radius: 14px; background: rgba(127,127,127,.18); color: inherit; font: inherit; font-weight: 600; display: grid; place-items: center; } button.kdv { cursor: pointer; }
.so-k.st-kid { display: flex; flex-direction: column; justify-content: center; align-items: stretch !important; gap: 6px; min-height: 0; overflow: hidden; cursor: pointer; text-align: left; } .st-kid > div { display: flex; align-items: center; gap: 10px; min-width: 0; } .st-kid > div > b { flex: 1; min-width: 0; font-size: 18px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .st-kid > div > span { flex: none; font-weight: 700; font-size: 17px; } .st-kid > small { display: block; max-width: 100%; min-width: 0; flex: none; font-size: 13px; opacity: .85; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`;
const aoKidN = (s) => String(s || '').trim().split(/\s+/)[0].toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');


Object.assign(AuroraOneCard.prototype, {
  _aKids() { return this._pTdLists().filter((l) => !l.gen).map((l) => ({e: l.e, n: l.n, id: l.e.slice(5).replace(/^zadania_/, '')})); },
  _aKidIs(e) { return this._aKids().some((k) => k.e === e); },
  _aKidSub() {   /* punkty z integracji (na zywo) */
    if (this._kidS || !this._hass || !this._hass.connection) return; this._kidS = 1; const re = () => { if (this._aIsV('zadania') && !this._tdEm) this._pVRender(true); if (this._kidT && this._pg) { this._pg.bento = null; this._pRender(); } };
    this._hass.connection.subscribeMessage((d) => { this._kidD = d || {}; re(); }, {type: 'aurora_one/kids/subscribe'}).catch((e) => { this._kidD = {old: !!e && e.code === 'unknown_command'}; this._kidS = this._kidD.old ? 1 : 0; re(); }); },
  _aKidP(e) { return ((this._kidD || {}).pts || {})[e] || {t: 0, w: 0}; },
  _aKidV(e, u) { return (((this._kidD || {}).val || {})[e] || {})[u] || 1; },
  _aKidCan() { return this._pTdEdit() && !!(this._kidD || {}).can; },
  _aKidWs(cmd, m) { return this._hass.callWS(Object.assign({type: 'aurora_one/kids/' + cmd}, m)).catch((e) => { if (!e || e.code !== 'unknown_command') this._pToast('Nie udało się zapisać punktów'); }); },
  _aKidAward(e, uid, undo) { if (this._aKidIs(e) && this._pTdEdit()) this._aKidWs('award', {entity_id: e, uid, undo: !!undo}); },   /* wolane przy potwierdzeniu / odznaczeniu przez rodzica */
  _aKidDesc(d) { const s = String(d || ''), i = s.indexOf('\n'); return s.indexOf('⏳') === 0 ? (i < 0 ? '' : s.slice(i + 1)) : s; },   /* opis bez znacznika oczekiwania */
  _aKidSk(k) { try { return this._skS().find((q) => aoKidN(q.nm) === aoKidN(k.n)) || null; } catch (e) { return null; } },
  _aKidDay(q) {   /* najblizszy dzien z lekcjami, ktory jeszcze trwa: [data, lekcje] */
    this._skLoad(q.k); const c = (this._skCal || {})[q.k] || {plan: [], duty: [], t: 0}, now = Date.now(), n = (c.plan || []).filter((e) => !e.ad).sort((a, b) => a.s - b.s), f = n.find((e) => +e.e > now); return {t: c.t, duty: c.duty || [], d: f ? f.s : null, L: f ? n.filter((e) => e.s.toDateString() === f.s.toDateString()) : []}; },
  _aKidDn(d) { const a = new Date(), n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000); return n === 0 ? 'Dziś' : n === 1 ? 'Jutro' : aoT(DAYS[d.getDay()]) + ', ' + d.getDate() + '.' + String(d.getMonth() + 1).padStart(2, '0'); },
  _aKidIt(k) { this._pTdLoad(k.e); const c = (this._tdC || {})[k.e]; return c && c.items ? c.items : null; },
  _aKidHead(e) {   /* Zadania: suma punktow obok postepu */
    if (!this._aKidIs(e)) return ''; this._aCssOnce('aokidcss', AO_KID_CSS); this._aKidSub(); const D = this._kidD; if (!D || D.old) return ''; const P = this._aKidP(e); return `<div class="kdp"><b>⭐ ${P.t}</b><small>w tym tygodniu: ${P.w}</small></div>`; },
  _aKidChip(e, u) {   /* Zadania: wartosc obowiazku (rodzic zmienia dotknieciem) */
    if (!this._aKidIs(e) || !this._kidD || this._kidD.old) return ''; const v = this._aKidV(e, u); return this._aKidCan() ? `<button class="kdv" data-a="kidval" data-e="${esc(e)}" data-u="${esc(u)}" aria-label="Zmień liczbę punktów">+${v} ⭐</button>` : `<span class="kdv">+${v} ⭐</span>`; },
  _aKidNote(e) { if (!this._aKidIs(e) || !this._pTdEdit() || !this._kidD) return ''; return this._kidD.old ? '<div class="empty">Punkty zaczną działać po ponownym uruchomieniu Home Assistanta.</div>' : this._aKidCan() ? '<div style="font-size:12.5px;opacity:.75;margin-top:10px">Dotknij liczby punktów, aby ją zmienić. Punkty naliczają się po potwierdzeniu obowiązku.</div>' : ''; },
  _aKidTile(p) {
    this._aCssOnce('aokidcss', AO_KID_CSS); this._kidT = 1; this._aKidSub(); const L = this._aKids(), k = p.e ? L.find((x) => x.e === p.e) : L[0]; if (!k) return '<div class="so-k so-em">Wybierz listę zadań dziecka (todo.zadania_…)</div>';
    const it = this._aKidIt(k) || [], n = it.filter((x) => x.status !== 'completed' && String(x.description || '').indexOf('⏳') !== 0).length, w = it.filter((x) => x.status !== 'completed').length - n, q = this._aKidSk(k), S = q ? this._aKidDay(q) : null;
    return `<div class="so-k st-kid" data-a="go" data-go="zadania:${esc(k.e)}"><div><b>${esc(p.n || k.n)}</b>${(this._kidD || {}).old ? '' : `<span>⭐ ${this._aKidP(k.e).t}</span>`}</div><small>${n ? `Do zrobienia: ${n}` : it.length ? 'Obowiązki zrobione' : 'Brak obowiązków'}${w ? ` · ⏳ ${w}` : ''}</small>${S && S.d ? `<small>${this._aKidDn(S.d)} · ${String(S.d.getHours()).padStart(2, '0')}:${String(S.d.getMinutes()).padStart(2, '0')} ${esc((S.L.find((e) => +e.e > Date.now()) || S.L[0]).t)}</small>` : ''}</div>`; },
  _aKidAct(ds) { if (!this._aKidCan()) return; const V = [1, 2, 3, 5, 10], v = V[(V.indexOf(this._aKidV(ds.e, ds.u)) + 1) % V.length]; this._aKidWs('value', {entity_id: ds.e, uid: ds.u, value: v}); }
});

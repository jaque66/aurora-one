/* ===== Aurora One 2.2: „Dlaczego?” – w oknie urzadzenia: co je ostatnio wlaczylo / wylaczylo =====
   Dane: dziennik Home Assistanta (logbook/get_events, jedna encja, 3 dni) – automatyzacja, skrypt, osoba, asystent, inne urzadzenie.
   Bez wpisu o przyczynie = zmiana przyszla z samego urzadzenia (przycisk, pilot, aplikacja producenta). */
const AO_WHY_D = ['light', 'switch', 'input_boolean', 'fan', 'cover', 'lock', 'climate', 'humidifier', 'water_heater', 'valve', 'siren', 'vacuum', 'media_player'];
const AO_WHY_S = {on: 'Włączone', off: 'Wyłączone', open: 'Otwarte', closed: 'Zamknięte', opening: 'Otwieranie', closing: 'Zamykanie', locked: 'Zamknięte na klucz', unlocked: 'Otwarty zamek', playing: 'Odtwarza', paused: 'Pauza', idle: 'Bezczynny', standby: 'Czuwanie'};
const AO_WHY_T = ['tg', 'stotog', 'stomi', 'rpopt', 'rpmsel', 'rplop', 'lktg', 'exp', 'purifier'];   /* co mozna przytrzymac; przyciski sterujace (gora / dol, glosnosc, plus / minus) dzialaja jak dotad */
const AO_WHY_A = {conversation: 'Asystent głosowy', assist_pipeline: 'Asystent głosowy', assist_satellite: 'Asystent głosowy', alexa: 'Alexa', google_assistant: 'Asystent Google', homekit: 'HomeKit'};
const AO_WHY_CSS = `.aowhy { font-size: 13px; line-height: 1.35; border-radius: 16px; padding: 10px 12px; background: rgba(127,127,127,.12); }
.aowhy:empty { display: none; } .aowhy .wyh { font-size: 12px; opacity: .7; } .aowhy .wyr { display: flex; gap: 10px; align-items: center; min-width: 0; margin-top: 6px; } .aowhy .wyr > ha-icon { --mdc-icon-size: 20px; flex: none; opacity: .85; }
.aowhy .wyt { min-width: 0; flex: 1; overflow-wrap: anywhere; } .aowhy .wyt b { font-weight: 600; } .aowhy .wyt small { display: block; font-size: 12px; opacity: .75; }
.aowhy summary { cursor: pointer; padding: 8px 0 2px; font-size: 13px; opacity: .85; } .aowhy .wyl { max-height: 200px; overflow: auto; }`;

Object.assign(AuroraOneCard.prototype, {
  _aWhyLis(r) {
    r.addEventListener('pointerdown', (e) => this._aWhyDown(e));
    r.addEventListener('contextmenu', (e) => { if (this._whyHold) e.preventDefault(); });   /* dlugie przytrzymanie na telefonie: bez menu przegladarki */
    r.addEventListener('toggle', (e) => { const w = e.target.closest && e.target.closest('[data-why]'); if (w) this._whyOp = e.target.open ? w.dataset.why : this._whyOp === w.dataset.why ? '' : this._whyOp; }, true); },   /* rozwinieta lista zostaje rozwinieta po odswiezeniu okna */
  _aWhyEnt(t) {   /* urzadzenie pod palcem w otwartym widoku ('' = brak albo nie wiadomo ktore) */
    if (!t || !t.closest || !t.closest('#vb') || t.closest('input, select, textarea, a, .aohsv, .st-lgb, .st-lc, .st-clc')) return ''; const S = this._hass.states, ac = t.closest('[data-a]'), bt = t.closest('button');
    if (ac && AO_WHY_T.indexOf(ac.dataset.a) < 0) return ''; if (bt && !bt.dataset.a) return ''; if (ac && ac.dataset.a === 'purifier') return PC.purifier && S[PC.purifier] ? PC.purifier : '';
    for (let n = t; n && n.id !== 'vb'; n = n.parentElement) { const E = new Set(); (n.dataset && n.dataset.e ? [n] : [...n.querySelectorAll('[data-e]')]).forEach((x) => { const e = x.dataset.e; if (S[e] && AO_WHY_D.indexOf(e.split('.')[0]) >= 0) E.add(e); }); if (E.size) return E.size === 1 ? [...E][0] : ''; if (n.matches('.vc, .iw, .so-k, .st')) return ''; }
    return ''; },
  _aWhyDown(ev) {
    this._whyHold = false; if (this._stEd || !this._hass || !this._vw || (ev.button || 0) > 0) return; const t = ev.target, e = this._aWhyEnt(t); if (!e) return; const tl = t.closest('.st[data-th]'); if (tl) return;   /* kafelek z wlasna akcja przytrzymania */
    if (/^light\./.test(e) && t.closest('[data-a="tg"]') && this._aOpHas(e)) return;   /* to przytrzymanie obsluguje juz okno swiatla */
    const x0 = ev.clientX, y0 = ev.clientY, W = window, tm = setTimeout(() => { if (!this.isConnected) return; this._whyHold = true; this._lpFired = true; try { if (navigator.vibrate) navigator.vibrate(15); } catch (x) { /* ignore */ } this._aOpGo(e); }, 550);
    const mv = (q) => { if (Math.abs(q.clientX - x0) > 10 || Math.abs(q.clientY - y0) > 10) end(); }, end = () => { clearTimeout(tm); W.removeEventListener('pointermove', mv, true); W.removeEventListener('pointerup', end, true); W.removeEventListener('pointercancel', end, true); if (this._whyHold) setTimeout(() => { this._lpFired = false; this._whyHold = false; }, 400); };
    W.addEventListener('pointermove', mv, true); W.addEventListener('pointerup', end, true); W.addEventListener('pointercancel', end, true); },
  _aWhyH(e) {   /* miejsce w oknie urzadzenia; tresc dochodzi po odpowiedzi dziennika */
    if (!e || AO_WHY_D.indexOf(e.split('.')[0]) < 0 || !this._hass || !this._hass.states[e]) return '';
    const R = this.shadowRoot; if (R && !R.getElementById('aowhycss')) { const s = document.createElement('style'); s.id = 'aowhycss'; s.textContent = AO_WHY_CSS; R.appendChild(s); }
    this._aWhyLoad(e); return `<div class="aowhy" data-why="${esc(e)}">${this._aWhyI(e)}</div>`; },
  _aWhyLoad(e) {   /* raz na zmiane stanu; po swiezej zmianie z opoznieniem, bo dziennik zapisuje sie co kilka sekund */
    const o = this._hass.states[e], C = this._whyC = this._whyC || {}, c = C[e] = C[e] || {}, k = o.state + '|' + o.last_changed; if (c.k === k && (c.busy || Date.now() - c.at < 60000)) return;
    c.k = k; c.busy = true; c.at = Date.now(); clearTimeout(c.t);
    const get = async (again) => { let r = null; try { r = await this._hass.callWS({type: 'logbook/get_events', start_time: new Date(Date.now() - 3 * 86400000).toISOString(), end_time: new Date().toISOString(), entity_ids: [e]}); } catch (x) { r = null; }
      if (c.k !== k) return;
      const L = Array.isArray(r) ? r.filter((x) => x && x.entity_id === e && x.state !== undefined) : null; if (L) L.forEach((x, i) => { x._bk = i > 0 && /^(unavailable|unknown)$/.test(L[i - 1].state); });
      const V = L && L.filter((x) => !/^(unavailable|unknown|buffering)$/.test(x.state)).filter((x, i, A) => !/^media_player\./.test(e) || !i || A[i - 1].state !== x.state).reverse(), cur = this._hass.states[e];
      if (V && !again && cur && !/^(unavailable|unknown)$/.test(cur.state) && Date.now() - Date.parse(cur.last_changed) < 60000 && !(V[0] && V[0].state === cur.state && V[0].when * 1000 > Date.parse(cur.last_changed) - 3000)) { c.t = setTimeout(() => get(true), 5000); return; }   /* wpisu jeszcze nie ma */
      c.L = V; c.err = !V; c.busy = false; c.at = Date.now(); this._aWhyFill(e); };
    c.t = setTimeout(() => get(false), Date.now() - Date.parse(o.last_changed) < 6000 ? 2500 : 0); },
  _aWhyFill(e) { const R = this.shadowRoot; if (!R) return; const h = this._aWhyI(e); R.querySelectorAll('[data-why]').forEach((x) => { if (x.dataset.why === e) x.innerHTML = h; }); },
  _aWhyC(x) {   /* przyczyna wpisu: [ikona, co, nazwa, wyzwalacz] */
    const S = this._hass.states, nm = (id) => (S[id] && S[id].attributes.friendly_name) || id, d = x.context_domain || '', ev = x.context_event_type || '', src = String(x.context_source || ''), se = (src.match(/[a-z_]+\.[a-z0-9_]+/) || [''])[0];
    const by = se && S[se] ? nm(se) : /^time/.test(src) ? 'o ustalonej godzinie' : /^sun/.test(src) ? 'wschód / zachód słońca' : '';
    if (ev === 'automation_triggered' || d === 'automation') return ['mdi:robot-outline', 'Automatyzacja', x.context_name || (x.context_entity_id ? nm(x.context_entity_id) : ''), by];
    if (ev === 'script_started' || d === 'script') return ['mdi:script-text-outline', 'Skrypt', x.context_name || (x.context_entity_id ? nm(x.context_entity_id) : ''), ''];
    if (AO_WHY_A[d]) return ['mdi:microphone-outline', AO_WHY_A[d], '', ''];
    if (d === 'scene') return ['mdi:palette-outline', 'Scena', x.context_name || '', ''];
    if (x.context_user_id) { const p = Object.keys(S).find((k) => /^person\./.test(k) && S[k].attributes.user_id === x.context_user_id); return ['mdi:account-outline', p ? nm(p) : 'Zalogowany użytkownik', '', 'z aplikacji lub dashboardu']; }
    if (x.context_entity_id && x.context_entity_id !== x.entity_id) return ['mdi:link-variant', 'Inne urządzenie', x.context_entity_id_name || nm(x.context_entity_id), ''];
    if (x._bk) return ['mdi:lan-connect', 'Powrót połączenia', '', 'urządzenie było niedostępne'];
    if (ev === 'call_service') return ['mdi:home-assistant', 'Polecenie Home Assistanta', [d, x.context_service].filter(Boolean).join('.'), ''];
    return ['mdi:gesture-tap-button', 'Samo urządzenie', '', /^media_player\./.test(x.entity_id) ? 'pilot, telefon lub aplikacja na urządzeniu' : 'przycisk, pilot lub aplikacja producenta']; },
  _aWhyW(t) { const d = new Date(t * 1000), n = new Date(), p = (v) => String(v).padStart(2, '0'), hm = p(d.getHours()) + ':' + p(d.getMinutes()), y = new Date(n.getFullYear(), n.getMonth(), n.getDate() - 1); return d.toDateString() === n.toDateString() ? hm : d.toDateString() === y.toDateString() ? 'wczoraj ' + hm : p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' + hm; },
  _aWhyR(x) { const q = this._aWhyC(x), o = this._hass.states[x.entity_id]; let s = AO_WHY_S[x.state]; if (!s) { s = x.state; try { if (this._hass.formatEntityState && o) s = this._hass.formatEntityState(o, x.state); } catch (e) { /* ignore */ } }
    return `<div class="wyr"><ha-icon icon="${q[0]}"></ha-icon><div class="wyt"><b>${esc(q[1])}</b>${q[2] ? ` <span>${esc(q[2])}</span>` : ''}${q[3] ? `<small>${esc(q[3])}</small>` : ''}<small><span>${esc(s)}</span> · <span>${esc(this._aWhyW(x.when))}</span></small></div></div>`; },
  _aWhyI(e) { const c = (this._whyC || {})[e], hd = '<div class="wyh">Dlaczego?</div>'; if (!c || (c.busy && !c.L)) return hd + '<div class="wyr"><div class="wyt"><small>Sprawdzam dziennik…</small></div></div>'; if (c.err) return '';   /* bez dziennika (wylaczony logbook) sekcji nie ma */
    if (!c.L.length) return hd + '<div class="wyr"><div class="wyt"><small>Brak zmian w ostatnich 3 dniach</small></div></div>';
    if (c.busy) return hd + '<div class="wyr"><div class="wyt"><small>Sprawdzam dziennik…</small></div></div>';
    return hd + this._aWhyR(c.L[0]) + (c.L.length > 1 ? `<details${this._whyOp === e ? ' open' : ''}><summary>Wcześniejsze zmiany</summary><div class="wyl">${c.L.slice(1, 9).map((x) => this._aWhyR(x)).join('')}</div></details>` : ''); }
});

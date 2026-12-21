/* ===== Aurora One 2.0: Ustawienia domu – edycja konfiguracji dashboardu zapisywanej w integracji (aurora_one/config/*) =====
   Widok „Ustawienia domu” (tylko administrator, wejscie z Ustawien): pokoje i sekcje domu z wyborem encji, JSON calosci
   (pola bez formularza), kopie z przywracaniem. Zapis z numerem wersji - zmiana z innego urzadzenia w miedzyczasie = komunikat, bez nadpisania. */
const AOHS_TABS = [['rooms', 'Pokoje', 'mdi:sofa-outline'], ['out', 'Pogoda', 'mdi:weather-partly-cloudy'], ['sec', 'Bezpieczeństwo', 'mdi:shield-home-outline'], ['air', 'Klimat i powietrze', 'mdi:thermometer'], ['wash', 'Pralka', 'mdi:washing-machine'], ['media', 'Multimedia', 'mdi:television'], ['dev', 'Urządzenia', 'mdi:battery-outline'], ['other', 'Inne', 'mdi:dots-horizontal'], ['json', 'Zaawansowane', 'mdi:code-json'], ['bak', 'Kopie', 'mdi:history']];
/* pole: [sciezka, etykieta, rodzaj, domeny, podpowiedz]; rodzaje: e encja, el lista encji, pairs [encja, nazwa], dev [encja, nazwa, ikona], n liczba, s tekst, b tak/nie, tags lista slow */
const AOHS_F = {
  out: [['out.weather', 'Prognoza pogody', 'e', 'weather'], ['out.t', 'Temperatura na zewnątrz', 'e', 'sensor'], ['out.h', 'Wilgotność na zewnątrz', 'e', 'sensor'], ['warn', 'Ostrzeżenia pogodowe', 'e', 'sensor', 'czujnik z atrybutem warnings (np. integracja IMGW)']],
  sec: [['alarm', 'Centrala alarmowa', 'e', 'alarm_control_panel,binary_sensor,sensor'], ['alarmSw', 'Przełącznik alarmu', 'e', 'switch,input_boolean'], ['door', 'Drzwi wejściowe', 'e', 'binary_sensor,lock'], ['gas', 'Czujnik gazu', 'e', 'binary_sensor,sensor'], ['floodK', 'Zalanie – kuchnia', 'e', 'binary_sensor'], ['floodL', 'Zalanie – łazienka', 'e', 'binary_sensor'], ['deviceLocks', 'Blokady urządzeń (np. TV)', 'el', 'switch,input_boolean', 'harmonogram ustawisz w widoku blokady']],
  air: [['pm', 'Pył PM2.5', 'e', 'sensor'], ['purifier', 'Oczyszczacz', 'e', 'fan,switch'], ['temps', 'Czujniki temperatury', 'pairs', 'sensor'], ['hums', 'Czujniki wilgotności', 'pairs', 'sensor'], ['humMin', 'Wilgotność – minimum (%)', 'n'], ['humMax', 'Wilgotność – maksimum (%)', 'n']],
  wash: [['wash.status', 'Stan pralki', 'e', 'sensor,select'], ['wash.end', 'Pozostały czas / koniec', 'e', 'sensor'], ['wash.idle', 'Stany „nie pierze”', 'tags', '', 'oddziel przecinkami, np. power_off, end']],
  media: [['media.active', 'Wybór aktywnego TV', 'e', 'input_select,select'], ['media.radio', 'Radio', 'e', 'media_player'], ['media.tvs', 'Telewizory i odtwarzacze', 'dev', 'media_player'], ['tvHome', 'Strona Dom na TV', 'dev', 'media_player'], ['radioPlayers', 'Głośniki dla radia', 'el', 'media_player'], ['mute', 'Wyciszenie', 'e', 'switch,input_boolean']],
  dev: [['lightsOff', 'Światła do „Wyłącz wszystkie”', 'el', 'light,switch'], ['bats', 'Baterie', 'el', 'sensor'], ['offline', 'Urządzenia do pilnowania (dostępność)', 'pairs', ''], ['tab.bat', 'Bateria tabletu', 'e', 'sensor'], ['tab.chg', 'Ładowanie tabletu', 'e', 'binary_sensor']],
  other: [['cal', 'Kalendarze', 'el', 'calendar'], ['calDays', 'Kalendarz – liczba dni', 'n'], ['pipeline', 'Potok asystenta', 'e', 'select'], ['remWarn', 'Przypomnienia – ostrzeżenie (dni)', 'n'], ['f1.on', 'Formuła 1', 'b']],
};
const AOHS_ROOM = [['name', 'Nazwa', 's'], ['icon', 'Ikona', 's', '', 'np. mdi:sofa'], ['c', 'Kolor', 'col'], ['t', 'Temperatura', 'e', 'sensor'], ['h', 'Wilgotność', 'e', 'sensor'], ['occ', 'Obecność / ruch', 'e', 'binary_sensor'], ['lux', 'Natężenie światła', 'e', 'sensor'], ['door', 'Drzwi / okno', 'e', 'binary_sensor'], ['leak', 'Czujnik zalania', 'e', 'binary_sensor'], ['climate', 'Termostat / klimatyzacja', 'e', 'climate'], ['auto', 'Automatyzacja pokoju', 'e', 'automation', 'przełącznik w nagłówku widoku pokoju'], ['wash', 'Pralka w tym pokoju', 'b'], ['msg', 'Temat MQTT wiadomości', 's', '', 'panel w pokoju (opcjonalnie)'], ['mp', 'Odtwarzacze', 'el', 'media_player'], ['dev', 'Urządzenia', 'dev', 'light,switch,fan,cover,climate,media_player,input_boolean']];
const AOHS_CSS = `.aohs{display:flex;flex-direction:column;gap:10px;max-width:980px;margin:0 auto;padding-bottom:24px}
.aohs .aohst{display:flex;gap:6px;overflow-x:auto;padding:2px 0 4px;scrollbar-width:none}.aohs .aohst button{flex:none;display:flex;align-items:center;gap:6px;padding:8px 12px;border-radius:12px;border:1px solid rgba(127,127,127,.18);background:rgba(127,127,127,.08);color:inherit;font:inherit;font-size:13px;cursor:pointer}
.aohs .aohst button.on{background:var(--a,#8fb7ff);color:#0b1220;border-color:transparent}.aohs .aohst ha-icon,.aohs .aohst ao-i{--mdc-icon-size:17px}
.aohs .aohsc{border-radius:18px;padding:14px;background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.14);display:flex;flex-direction:column;gap:12px}
.aohs .aohsf{display:grid;grid-template-columns:minmax(150px,240px) 1fr;gap:6px 12px;align-items:start}.aohs .aohsf>label{font-size:13px;opacity:.85;padding-top:9px}.aohs .aohsf small{display:block;font-size:11.5px;opacity:.6;margin-top:3px}
.aohs input,.aohs select,.aohs textarea{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid rgba(127,127,127,.28);background:rgba(0,0,0,.18);color:inherit;font:inherit;font-size:13.5px;min-width:0}
.aohs .aohsh{font-size:11.5px;opacity:.65;margin-top:3px}.aohs .aohsh.bad{color:#ff8a8a;opacity:1}
.aohs .aohsr{display:flex;gap:6px;align-items:center;margin-bottom:6px}.aohs .aohsr>*{flex:1}.aohs .aohsr>.aohsx{flex:none}
.aohs button.aohsx,.aohs button.aohsb{border:1px solid rgba(127,127,127,.25);background:rgba(127,127,127,.1);color:inherit;border-radius:10px;padding:7px 11px;font:inherit;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.aohs button.aohsp{background:var(--a,#8fb7ff);color:#0b1220;border-color:transparent;font-weight:600}.aohs button:disabled{opacity:.45;cursor:default}
.aohs .aohsl{display:flex;flex-direction:column;gap:6px}.aohs .aohsi{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:rgba(127,127,127,.08);cursor:pointer}.aohs .aohsi b{flex:1}.aohs .aohsi small{opacity:.6}
.aohs .aohsi .aohsdot{width:12px;height:12px;border-radius:50%;flex:none}
.aohs .aohsft{position:sticky;top:0;display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:14px;background:rgba(16,22,36,.97);box-shadow:0 6px 18px rgba(0,0,0,.25);z-index:2}.aohs .aohsft span{flex:1;font-size:12.5px;opacity:.8}
.aohs .aohsm{font-size:12.5px;opacity:.7}.aohs .aohsw{padding:10px 12px;border-radius:12px;background:rgba(255,179,64,.14);font-size:13px}
.aohs textarea{min-height:360px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:1.45}
@media (max-width:640px){.aohs .aohsf{grid-template-columns:1fr}.aohs .aohsf>label{padding-top:2px}}`;

Object.assign(AuroraOneCard.prototype, {
  _aHsBase() { const c = AO_CF.c; return {cfg: JSON.parse(JSON.stringify((c && c.cfg) || (this._config && this._config.cfg) || {})), rev: c ? c.rev : undefined}; },
  _aHsMount(el) {   /* widok Ustawienia domu */
    if (!(this._hass.user || {}).is_admin) { el.innerHTML = '<div class="empty">Ustawienia domu może zmieniać tylko administrator.</div>'; return; }
    const B = this._aHsBase(); const H = this._aHs = {el, tab: (this._aHs && this._aHs.tab) || 'rooms', d: B.cfg, rev: B.rev, dirty: false, room: null, msg: '', busy: 0, bak: null, json: null};
    el.addEventListener('click', (ev) => { const b = ev.target.closest('[data-hs]'); if (b && !b.disabled) this._aHsAct(b.dataset.hs, b.dataset); });
    el.addEventListener('change', (ev) => { const f = ev.target.closest('[data-hf]'); if (f) this._aHsField(f); });
    el.addEventListener('input', (ev) => { const f = ev.target.closest('[data-hj]'); if (f) { H.json = f.value; if (!H.dirty) { H.dirty = true; this._aHsFoot(); } } });
    el.addEventListener('keydown', (ev) => ev.stopPropagation());   /* skroty klawiszowe HA nie przejmuja pisania */
    this._aHsDraw(); },
  _aHsGet(o, p) { return p.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o); },
  _aHsSet(o, p, v) { const K = p.split('.'); let a = o; K.slice(0, -1).forEach((k) => { if (!a[k] || typeof a[k] !== 'object') a[k] = {}; a = a[k]; }); a[K[K.length - 1]] = v; },
  _aHsTgt() { const H = this._aHs; return H.room != null ? (H.d.rooms || [])[H.room] : H.d; },
  _aHsField(f) {   /* zmiana pola formularza */
    const H = this._aHs, T = this._aHsTgt(); if (!T) return; const p = f.dataset.hf, k = f.dataset.hk, i = f.dataset.hi != null ? +f.dataset.hi : null, j = f.dataset.hj2 != null ? +f.dataset.hj2 : null; let v = f.type === 'checkbox' ? f.checked : f.value.trim();
    if (k === 'n') v = v === '' ? 0 : +String(v).replace(',', '.'); if (k === 'tags') v = String(v).split(',').map((x) => x.trim()).filter(Boolean);
    if (k === 'el-add') { if (!v) return; const L = (this._aHsGet(T, p) || []).slice(); if (L.indexOf(v) < 0) L.push(v); this._aHsSet(T, p, L); }
    else if (i != null) { const L = JSON.parse(JSON.stringify(this._aHsGet(T, p) || [])); if (j != null) { if (!Array.isArray(L[i])) L[i] = []; L[i][j] = v; } else L[i] = v; this._aHsSet(T, p, L); }
    else this._aHsSet(T, p, v);
    H.dirty = true; this._aHsDraw(); },
  _aHsAct(a, ds) {
    const H = this._aHs, T = this._aHsTgt(), p = ds.p, L = () => JSON.parse(JSON.stringify((T && this._aHsGet(T, p)) || []));
    if (a === 'tab') { if (H.tab === 'json' && H.json != null && !this._aHsJson()) return; H.tab = ds.v; H.room = null; this._aHsDraw(); if (ds.v === 'bak') this._aHsBak(); return; }
    if (a === 'room') { H.room = +ds.v; this._aHsDraw(); this._aHsTop(); return; }
    if (a === 'rooms') { H.room = null; this._aHsDraw(); return; }
    if (a === 'radd') { const R = H.d.rooms || (H.d.rooms = []); let n = R.length + 1, id = 'pokoj_' + n; while (R.some((r) => r.id === id)) id = 'pokoj_' + (++n); R.push({id, name: 'Nowy pokój', icon: 'mdi:door', c: Object.keys(PAL)[R.length % Object.keys(PAL).length], dev: []}); H.room = R.length - 1; H.dirty = true; this._aHsDraw(); return; }
    if (a === 'rmv') { const R = H.d.rooms, i = +ds.v, j = i + +ds.d; if (!R || j < 0 || j >= R.length) return; [R[i], R[j]] = [R[j], R[i]]; H.dirty = true; this._aHsDraw(); return; }
    if (a === 'rdel') { const R = H.d.rooms || []; if (H.ask !== 'rdel' + ds.v) { H.ask = 'rdel' + ds.v; this._aHsDraw(); return; } H.ask = null; R.splice(+ds.v, 1); H.room = null; H.dirty = true; this._aHsDraw(); return; }
    if (a === 'add') { const X = L(); X.push(ds.k === 'dev' ? ['', '', ''] : ds.k === 'pairs' ? ['', ''] : ''); this._aHsSet(T, p, X); H.dirty = true; this._aHsDraw(); return; }
    if (a === 'del') { const X = L(); X.splice(+ds.i, 1); this._aHsSet(T, p, X); H.dirty = true; this._aHsDraw(); return; }
    if (a === 'undo') { const B = this._aHsBase(); H.d = B.cfg; H.rev = B.rev; H.dirty = false; H.json = null; H.msg = ''; H.room = null; this._aHsDraw(); return; }
    if (a === 'save') { this._aHsSave(); return; }
    if (a === 'yaml') { if (H.ask !== 'yaml') { H.ask = 'yaml'; this._aHsDraw(); return; } H.ask = null; this._aHsYaml(); return; }
    if (a === 'restore') { if (H.ask !== 'res' + ds.v) { H.ask = 'res' + ds.v; this._aHsDraw(); return; } H.ask = null; H.busy = 1; this._aHsFoot();
      this._hass.callWS({type: 'aurora_one/config/restore', dashboard: AO_CF.dash || aoCfgDash(), at: +ds.v}).then((r) => { H.busy = 0; H.d = JSON.parse(JSON.stringify(r.cfg || {})); H.rev = r.rev; H.dirty = false; H.json = null; H.msg = 'Przywrócono kopię'; this._pToast('Przywrócono kopię ustawień'); this._aHsBak(); this._aHsDraw(); }).catch((e) => { H.busy = 0; H.msg = 'Błąd: ' + ((e && e.message) || e); this._aHsDraw(); }); return; }
  },
  _aHsJson() { const H = this._aHs; try { const o = JSON.parse(H.json); if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('to nie jest obiekt'); H.d = o; H.json = null; return true; } catch (e) { H.msg = 'Błąd w JSON: ' + e.message; this._aHsFoot(); return false; } },
  _aHsSave() {
    const H = this._aHs; if (H.busy) return; if (H.json != null && !this._aHsJson()) return; if (AO_CF.off) { H.msg = 'Integracja Aurora One nie ma jeszcze nowego API – zrestartuj Home Assistanta po aktualizacji.'; this._aHsFoot(); return; }
    H.busy = 1; H.msg = 'Zapisuję…'; this._aHsFoot(); const m = {type: 'aurora_one/config/set', dashboard: AO_CF.dash || aoCfgDash(), cfg: H.d, src: 'editor'}; if (H.rev != null) m.rev = H.rev;
    this._hass.callWS(m).then((r) => { H.busy = 0; H.rev = r.rev; H.dirty = false; H.msg = 'Zapisano'; this._pToast('Zapisano ustawienia domu'); this._aHsFoot(); })
      .catch((e) => { H.busy = 0; H.msg = (e && e.code === 'conflict') ? 'Ustawienia zmieniły się na innym urządzeniu. „Odrzuć zmiany” wczyta aktualne.' : 'Nie udało się zapisać: ' + ((e && e.message) || e); this._aHsFoot(); }); },
  async _aHsYaml() {   /* usuniecie z YAML kart Aurora One pol przeniesionych do integracji (cfg i opcje); kopia calej konfiguracji dashboardu w system_data */
    const H = this._aHs, h = this._hass, dash = AO_CF.dash || aoCfgDash(), C = AO_CF.c; if (!C || H.busy) return; H.busy = 1; H.msg = 'Czyszczę YAML…'; this._aHsFoot();
    try { const conf = await h.callWS({type: 'lovelace/config', url_path: dash}), old = JSON.parse(JSON.stringify(conf)), K = new Set(['cfg'].concat(Object.keys(C.opts || {}))); let n = 0;
      const walk = (o) => { if (Array.isArray(o)) { o.forEach(walk); return; } if (!o || typeof o !== 'object') return; if (typeof o.type === 'string' && /^custom:aurora-one-(card|saver-card)$/.test(o.type)) { K.forEach((k) => { if (k in o && k !== 'type' && k !== 'mode') { delete o[k]; n++; } }); } Object.keys(o).forEach((k) => walk(o[k])); };
      walk(conf); if (!n) { H.busy = 0; H.msg = 'YAML jest już czysty'; this._aHsDraw(); return; }
      await h.callWS({type: 'frontend/set_system_data', key: 'aurora_yamlbak:' + dash, value: {t: Date.now(), config: old}});   /* kopia przed zmiana */
      await h.callWS({type: 'lovelace/config/save', url_path: dash, config: conf}); H.busy = 0; H.msg = 'Wyczyszczono YAML (' + n + ' pól); kopia zapisana'; this._aYaml = {type: (this._aYaml || {}).type}; this._pToast('W YAML dashboardu zostało samo „type”'); this._aHsDraw();
    } catch (e) { H.busy = 0; H.msg = 'Nie udało się wyczyścić YAML: ' + ((e && e.message) || e); this._aHsDraw(); } },
  _aHsBak() { const H = this._aHs; this._hass.callWS({type: 'aurora_one/config/backups', dashboard: AO_CF.dash || aoCfgDash()}).then((L) => { H.bak = L || []; if (H.tab === 'bak') this._aHsDraw(); }).catch(() => { H.bak = []; if (H.tab === 'bak') this._aHsDraw(); }); },
  _aHsTop() { try { const s = this.shadowRoot.getElementById('vb'); if (s) s.scrollTop = 0; } catch (e) { /* ignore */ } },
  _aHsDl(dom) { return 'aohsdl-' + (dom || 'all').replace(/[^a-z_]/g, '-'); },   /* id listy podpowiedzi dla zestawu domen */
  _aHsDlMk(id) {   /* lista podpowiedzi encji (tworzona po narysowaniu; tresc zapamietana) */
    const H = this._aHs, dom = id === 'aohsdl-all' ? '' : id.slice(7).replace(/-/g, ','), D = dom ? dom.split(',') : null, st = this._hass.states, C = H.dlc || (H.dlc = {});
    if (!C[id] || C[id].n !== Object.keys(st).length) C[id] = {n: Object.keys(st).length, h: Object.keys(st).filter((e) => !D || D.indexOf(e.split('.')[0]) >= 0).sort().map((e) => `<option value="${esc(e)}">${esc((st[e].attributes || {}).friendly_name || '')}</option>`).join('')};
    const dl = document.createElement('datalist'); dl.id = id; dl.innerHTML = C[id].h; H.dlw.appendChild(dl); },
  _aHsHint(e) { if (!e) return ''; const o = this._hass.states[e]; return o ? `<div class="aohsh">${esc((o.attributes || {}).friendly_name || e)} · ${esc(this._hass.formatEntityState ? this._hass.formatEntityState(o) : o.state)}</div>` : '<div class="aohsh bad">Nie ma takiej encji</div>'; },
  _aHsIn(p, k, dom, v, i, j, ph) { const at = `data-hf="${esc(p)}" data-hk="${k}"${i != null ? ` data-hi="${i}"` : ''}${j != null ? ` data-hj2="${j}"` : ''}`; return k === 'e' || (k === 'ee') ? `<input ${at} list="${this._aHsDl(dom)}" value="${esc(v || '')}" placeholder="${esc(ph || 'encja…')}" autocomplete="off">` : `<input ${at} value="${esc(v == null ? '' : v)}" placeholder="${esc(ph || '')}" autocomplete="off">`; },
  _aHsFld(T, F) {   /* jedno pole formularza */
    const [p, lab, k, dom, hint] = F, v = this._aHsGet(T, p); let h = '';
    if (k === 'e') h = this._aHsIn(p, 'e', dom, v) + this._aHsHint(v);
    else if (k === 's') h = this._aHsIn(p, 's', '', v, null, null, hint);
    else if (k === 'n') h = `<input data-hf="${esc(p)}" data-hk="n" type="number" value="${esc(v == null ? '' : v)}">`;
    else if (k === 'b') h = `<label style="display:flex;gap:8px;align-items:center;padding-top:8px"><input type="checkbox" style="width:auto" data-hf="${esc(p)}" data-hk="b"${v ? ' checked' : ''}> tak</label>`;
    else if (k === 'tags') h = `<input data-hf="${esc(p)}" data-hk="tags" value="${esc((v || []).join(', '))}">`;
    else if (k === 'col') h = `<select data-hf="${esc(p)}" data-hk="s">${Object.keys(PAL).map((c) => `<option value="${c}"${v === c ? ' selected' : ''}>${esc(AOHS_COLN[c] || c)}</option>`).join('')}</select>`;
    else if (k === 'el') h = (v || []).map((e, i) => `<div class="aohsr">${this._aHsIn(p, 'e', dom, e, i)}<button class="aohsx" data-hs="del" data-p="${esc(p)}" data-i="${i}" aria-label="Usuń">✕</button></div>${this._aHsHint(e)}`).join('') + `<div class="aohsr"><input data-hf="${esc(p)}" data-hk="el-add" list="${this._aHsDl(dom)}" placeholder="+ dodaj encję…" autocomplete="off"></div>`;
    else if (k === 'pairs' || k === 'dev') h = (v || []).map((x, i) => { x = Array.isArray(x) ? x : [x]; return `<div class="aohsr">${this._aHsIn(p, 'e', dom, x[0], i, 0)}${this._aHsIn(p, 's', '', x[1], i, 1, 'nazwa')}${k === 'dev' ? this._aHsIn(p, 's', '', x[2], i, 2, 'mdi:ikona') : ''}<button class="aohsx" data-hs="del" data-p="${esc(p)}" data-i="${i}" aria-label="Usuń">✕</button></div>${this._aHsHint(x[0])}`; }).join('') + `<button class="aohsb" data-hs="add" data-p="${esc(p)}" data-k="${k}">+ Dodaj</button>`;
    return `<label>${esc(lab)}${hint && k !== 's' ? `<small>${esc(hint)}</small>` : ''}</label><div>${h}</div>`; },
  _aHsDraw() {
    const H = this._aHs; if (!H || !H.el.isConnected) return; const sc = this.shadowRoot.getElementById('vb'), top = sc ? sc.scrollTop : 0; const d = H.d;
    if (!H.dirty && AO_CF.c && AO_CF.c.rev !== H.rev && H.room == null) { const B = this._aHsBase(); H.d = B.cfg; H.rev = B.rev; }   /* zmiana z innego urzadzenia (bez wlasnych zmian) - wczytaj */
    let body = '';
    if (H.tab === 'rooms' && H.room == null) { const R = d.rooms || [];
      body = `<div class="aohsc"><div class="aohsm">Kolejność na liście = kolejność na dashboardzie. Dotknij pokoju, aby edytować.</div><div class="aohsl">${R.map((r, i) => `<div class="aohsi" data-hs="room" data-v="${i}"><span class="aohsdot" style="background:${(PAL[r.c] || PAL.lav)[1]}"></span><ha-icon icon="${esc(r.icon || 'mdi:door')}"></ha-icon><b>${esc(r.name || r.id)}</b><small>${(r.dev || []).length} urządz.</small><button class="aohsx" data-hs="rmv" data-v="${i}" data-d="-1" aria-label="W górę"${i ? '' : ' disabled'}>↑</button><button class="aohsx" data-hs="rmv" data-v="${i}" data-d="1" aria-label="W dół"${i < R.length - 1 ? '' : ' disabled'}>↓</button></div>`).join('') || '<div class="aohsm">Brak pokoi.</div>'}</div><div><button class="aohsb" data-hs="radd">+ Dodaj pokój</button></div></div>`; }
    else if (H.tab === 'rooms') { const r = (d.rooms || [])[H.room]; if (!r) { H.room = null; return this._aHsDraw(); }
      body = `<div class="aohsc"><div style="display:flex;gap:8px;align-items:center"><button class="aohsb" data-hs="rooms">← Pokoje</button><b style="flex:1">${esc(r.name || r.id)}</b><small class="aohsm">id: ${esc(r.id)}</small></div><div class="aohsf">${AOHS_ROOM.map((F) => this._aHsFld(r, F)).join('')}</div>
        <div><button class="aohsb" data-hs="rdel" data-v="${H.room}">${H.ask === 'rdel' + H.room ? 'Na pewno usunąć pokój?' : 'Usuń pokój'}</button></div></div>`; }
    else if (H.tab === 'json') body = `<div class="aohsc"><div class="aohsm">Cała konfiguracja domu (także pola bez formularza: paliwo, Guard, przypomnienia, serwer, zdarzenia…). Zmiany zatwierdza „Zapisz”.</div><textarea data-hj spellcheck="false">${esc(H.json != null ? H.json : JSON.stringify(d, null, 2))}</textarea></div>`;
    else if (H.tab === 'bak') body = `<div class="aohsc"><div class="aohsm">Każdy zapis zostawia kopię poprzedniej wersji (20 ostatnich). Przywrócenie też tworzy kopię – można je cofnąć.</div><div class="aohsl">${H.bak == null ? '<div class="aohsm">Wczytuję…</div>' : H.bak.length ? H.bak.map((b) => `<div class="aohsi"><ha-icon icon="mdi:history"></ha-icon><b>${esc(new Date(b.at * 1000).toLocaleString(AO_LNG === 'en' ? 'en-GB' : 'pl-PL'))}</b><small>${esc({migration: 'z YAML', editor: 'edytor', restore: 'przywrócenie', wizard: 'kreator', options: 'integracja', api: 'API'}[b.src] || b.src)} · ${b.rooms} pok. · wersja ${b.rev}</small><button class="aohsb" data-hs="restore" data-v="${b.at}">${H.ask === 'res' + b.at ? 'Na pewno?' : 'Przywróć'}</button></div>`).join('') : '<div class="aohsm">Brak kopii – pojawią się po pierwszej zmianie.</div>'}</div></div>`;
    else body = `<div class="aohsc"><div class="aohsf">${(AOHS_F[H.tab] || []).map((F) => this._aHsFld(d, F)).join('')}</div></div>`;
    const yml = AO_CF.c && !AO_CF.off && this._aYaml && this._aYaml.cfg && typeof this._aYaml.cfg === 'object' ? `<div class="aohsw" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="flex:1;min-width:200px">Ustawienia są już w integracji, a YAML karty nadal zawiera ich starą kopię (nie jest używana).</span><button class="aohsb" data-hs="yaml">${H.ask === 'yaml' ? 'Na pewno wyczyścić YAML?' : 'Wyczyść YAML'}</button></div>` : '';   /* 2.0: w YAML dashboardu zostaje samo type */
    const warn = AO_CF.off ? '<div class="aohsw">Integracja Aurora One nie ma jeszcze nowego API (zrestartuj Home Assistanta po aktualizacji) – zapis niemożliwy.</div>' : (!AO_CF.c ? '<div class="aohsw">Ustawienia są jeszcze w YAML karty – pierwszy zapis przeniesie je do integracji.</div>' : '');
    H.el.innerHTML = `<style>${AOHS_CSS}</style><div class="aohs">${warn}${yml}<div class="aohst">${AOHS_TABS.map((t) => `<button class="${H.tab === t[0] ? 'on' : ''}" data-hs="tab" data-v="${t[0]}"><ha-icon icon="${t[2]}"></ha-icon>${esc(t[1])}</button>`).join('')}</div><div class="aohsft"></div>${body}<div class="aohsdl" hidden></div></div>`;
    H.dlw = H.el.querySelector('.aohsdl'); new Set([...H.el.querySelectorAll('input[list]')].map((x) => x.getAttribute('list'))).forEach((id) => this._aHsDlMk(id));
    this._aHsFoot(); if (sc) sc.scrollTop = top; },
  _aHsFoot() { const H = this._aHs, f = H && H.el.querySelector('.aohsft'); if (!f) return; f.innerHTML = `<span>${esc(H.msg || (H.dirty ? 'Niezapisane zmiany' : 'Bez zmian'))}</span><button class="aohsb" data-hs="undo"${H.dirty && !H.busy ? '' : ' disabled'}>Odrzuć zmiany</button><button class="aohsb aohsp" data-hs="save"${H.dirty && !H.busy ? '' : ' disabled'}>Zapisz</button>`; },
});
const AOHS_COLN = {lav: 'Lawendowy', peach: 'Brzoskwiniowy', butter: 'Maślany', rose: 'Różowy', sky: 'Błękitny', aqua: 'Morski', mint: 'Miętowy', sand: 'Piaskowy'};

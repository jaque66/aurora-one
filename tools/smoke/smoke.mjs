/* Aurora One – test „dymny”: wczytuje zbudowana karte w happy-dom (bez przegladarki), podaje sztuczny Home Assistant
   i rysuje kazdy typ kafelka na tablecie i telefonie – w stanie zwyklym, z encjami niedostepnymi i z encjami, ktorych nie ma.
   Blad = wyjatek w konsoli, kafelek nienarysowany albo pusty. Uruchomienie: cd tools/smoke && npm ci && node smoke.mjs */
import {Window} from 'happy-dom';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BUNDLE = process.env.AO_BUNDLE || path.join(HERE, '../../custom_components/aurora_one/www/aurora-one-card.js');
const errors = [];

function makeWindow(w, h) {
  const win = new Window({width: w, height: h, url: 'http://localhost/aurora-one-test/home', settings: {disableJavaScriptFileLoading: true, disableCSSFileLoading: true, disableIframePageLoading: true, navigator: {userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome/120'}}});
  const g = globalThis;
  for (const k of ['window', 'document', 'customElements', 'HTMLElement', 'Node', 'Event', 'CustomEvent', 'KeyboardEvent', 'PointerEvent', 'MouseEvent', 'getComputedStyle', 'localStorage', 'sessionStorage', 'location', 'history', 'DOMParser', 'Element', 'ShadowRoot', 'MutationObserver', 'HTMLCanvasElement', 'Image']) { try { g[k] = win[k]; } catch (e) { /* ignore */ } }
  try { Object.defineProperty(g, 'navigator', {value: win.navigator, configurable: true}); } catch (e) { /* ignore */ }
  g.requestAnimationFrame = (f) => setTimeout(() => f(Date.now()), 16); g.cancelAnimationFrame = (t) => clearTimeout(t);
  win.requestAnimationFrame = g.requestAnimationFrame; win.cancelAnimationFrame = g.cancelAnimationFrame;
  g.ResizeObserver = win.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  g.IntersectionObserver = win.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  win.matchMedia = g.matchMedia = (q) => ({matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}});
  win.HTMLCanvasElement.prototype.getContext = function () { return new Proxy({}, {get: (t, k) => (k === 'canvas' ? this : k === 'measureText' ? () => ({width: 10}) : k in t ? t[k] : () => ({addColorStop() {}})), set: (t, k, v) => { t[k] = v; return true; }}); };
  win.console.error = (...a) => errors.push(a.map(String).join(' '));
  win.addEventListener('error', (e) => errors.push('error: ' + (e.message || e.error)));
  return win;
}

function fakeHass(mode) {
  const now = new Date().toISOString(), S = {};
  const add = (e, state, attributes = {}) => { S[e] = {entity_id: e, state: mode === 'na' ? 'unavailable' : state, attributes: Object.assign({friendly_name: e.split('.')[1]}, attributes), last_changed: now, last_updated: now, context: {id: 'x'}}; };
  add('weather.home', 'partlycloudy', {temperature: 7.5, humidity: 80, wind_speed: 12});
  add('sun.sun', 'below_horizon', {next_rising: new Date(Date.now() + 8 * 3600e3).toISOString(), next_setting: new Date(Date.now() + 20 * 3600e3).toISOString()});
  add('light.salon', 'on', {brightness: 180, color_mode: 'hs', rgb_color: [255, 160, 90], supported_color_modes: ['hs', 'color_temp'], min_color_temp_kelvin: 2200, max_color_temp_kelvin: 6500});
  add('light.lampa', 'off', {supported_color_modes: ['brightness']});
  add('switch.gniazdko', 'on');
  add('climate.klima', 'cool', {temperature: 22, current_temperature: 23.5, hvac_modes: ['off', 'cool', 'heat', 'auto', 'dry', 'fan_only'], hvac_action: 'cooling', min_temp: 16, max_temp: 30, fan_modes: ['auto', 'low'], fan_mode: 'auto'});
  add('climate.termostat', 'heat', {temperature: 21, current_temperature: 20.4, hvac_modes: ['off', 'heat'], hvac_action: 'heating', min_temp: 5, max_temp: 30});
  add('media_player.tv', 'on', {app_name: 'YouTube', device_class: 'tv', supported_features: 152461});
  add('media_player.glosnik', 'playing', {media_title: 'Utwór', media_artist: 'Wykonawca', volume_level: 0.3, supported_features: 152461});
  add('cover.roleta', 'open', {current_position: 70, supported_features: 15});
  add('sensor.temp', '22.4', {unit_of_measurement: '°C', device_class: 'temperature', state_class: 'measurement'});
  add('sensor.wilg', '55', {unit_of_measurement: '%', device_class: 'humidity'});
  add('sensor.pm25', '12', {unit_of_measurement: 'µg/m³', device_class: 'pm25'});
  add('binary_sensor.ruch', 'on', {device_class: 'motion'});
  add('binary_sensor.okno', 'on', {device_class: 'window'});
  add('scene.wieczor', 'scening'); add('script.film', 'off');
  add('vacuum.robot', 'docked', {battery_level: 90});
  add('fan.oczyszczacz', 'on');
  add('lock.zamek', 'locked'); add('alarm_control_panel.alarm', 'disarmed');
  add('person.ja', 'home'); add('timer.kuchnia', 'idle'); add('calendar.dom', 'off'); add('todo.zakupy', '2');
  add('sensor.niewidoczny_licznik', '7', {unit_of_measurement: 'x'});   /* encja, ktorej zaden kafelek nie pokazuje (test pomijania przerysowan) */
  add('camera.wejscie', 'idle', {entity_picture: '/api/camera_proxy/camera.wejscie'});
  return {states: S, entities: {}, devices: {}, areas: {}, floors: {}, user: {id: 'u', name: 'Test', is_admin: true}, language: 'pl', locale: {language: 'pl', number_format: 'language'}, themes: {darkMode: true}, config: {unit_system: {temperature: '°C'}, time_zone: 'Europe/Warsaw', version: '2026.12.0'},
    hassUrl: (p) => p, callService: async () => ({}), callWS: async (m) => (m && m.type === 'frontend/get_system_data' ? {value: null} : m && /history/.test(m.type) ? {} : []), callApi: async () => ([]),
    connection: {subscribeMessage: async () => () => {}, subscribeEvents: async () => () => {}, sendMessagePromise: async () => ({})}, formatEntityState: (o) => o.state, localize: (k) => k};
}

const ROOMS = [{id: 'salon', name: 'Salon', icon: 'mdi:sofa', t: 'sensor.temp', h: 'sensor.wilg', occ: 'binary_sensor.ruch', clim: 'climate.klima', door: 'binary_sensor.okno', mp: ['media_player.tv', 'media_player.glosnik'], dev: [['light.salon', 'Lampa', 'mdi:lamp'], ['light.lampa', 'Lampka', 'mdi:lamp'], ['cover.roleta', 'Roleta', 'mdi:blinds']]}];
const CFG = {rooms: ROOMS, order: ['salon'], hide: [], out: {weather: 'weather.home', t: 'sensor.temp', h: 'sensor.wilg'}, pm: 'sensor.pm25', purifier: 'fan.oczyszczacz', lightsOff: ['light.salon', 'light.lampa'], temps: [], hums: [], fuel: [], cal: ['calendar.dom'], media: {radio: 'media_player.glosnik', tvs: [['media_player.tv', 'TV', 'mdi:television']]}, vacuums: ['vacuum.robot']};
const TILES = [
  ['banner', {we: 'weather.home'}], ['pulse', {}], ['ribbon', {}], ['clock', {}], ['clock', {wx: true, we: 'weather.home'}], ['clockhouse', {}], ['weather', {we: 'weather.home', fc: 'h'}], ['house', {}], ['alerts', {}], ['text', {n: 'Tekst'}], ['logo', {}],
  ['room', {r: 'salon'}], ['room', {r: 'salon', sty: 'c'}], ['room', {r: 'salon', sty: 'm'}], ['room', {r: 'salon', sty: 's'}], ['room', {r: 'salon', sty: 'w', wic: true, ex: ['sensor.temp', 'light.salon'], wfree: true}],
  ['rooms', {}], ['rooms', {bgp: '1', sty: 'm'}], ['room', {r: 'salon', bgp: '2'}], ['roomnav', {}], ['lights', {}], ['lightctl', {e: 'light.salon'}], ['lightgrid', {e: ['light.salon', 'light.lampa']}], ['climatectl', {e: 'climate.klima'}], ['climatectl', {e: 'climate.klima', lay: 'panel'}],
  ['scenes', {e: ['scene.wieczor', 'script.film']}], ['covers', {e: ['cover.roleta']}], ['thermo', {e: 'climate.termostat'}], ['vac', {}], ['air', {}], ['energy', {}], ['people', {}],
  ['entity', {e: 'sensor.temp'}], ['entity', {e: 'light.salon', mode: 'button'}], ['slider', {e: 'cover.roleta'}], ['alarm', {}], ['timers', {}], ['media', {e: 'media_player.tv', pw: true}], ['media', {e: 'media_player.glosnik'}],
  ['camera', {e: 'camera.wejscie'}], ['notes', {}], ['now', {}], ['week', {}], ['kid', {}], ['qr', {x: 'https://example.com', n: 'Strona'}], ['search', {}], ['cal', {}], ['todo', {}], ['gauge', {e: 'sensor.pm25', min: 0, max: 75}], ['graph', {e: 'sensor.temp'}], ['school', {}], ['fuel', {}], ['guard', {}],
];
const MISSING = (p) => JSON.parse(JSON.stringify(p).replace(/"(light|climate|media_player|cover|sensor|scene|script|camera|weather|binary_sensor)\.[a-z0-9_]+"/g, '"$1.nie_ma"'));   /* encje, ktorych nie ma */

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0, win = null; const MISS = new Set();
for (const [dev, w, h] of [['tablet', 1280, 800], ['phone', 390, 844]]) {
  for (const mode of ['ok', 'na', 'missing']) {
    win = makeWindow(w, h); errors.length = 0; if (process.env.AO_LANG) win.localStorage.setItem('aone_lang', process.env.AO_LANG);   /* AO_LANG=en: test tlumaczenia */
    try { const IC = ['mdi:lightbulb', 'mdi:lightbulb-outline', 'mdi:lightbulb-on', 'mdi:sofa', 'mdi:thermometer', 'mdi:water-percent', 'mdi:power', 'mdi:play', 'mdi:pause', 'mdi:skip-next', 'mdi:skip-previous', 'mdi:chevron-down', 'mdi:chevron-up', 'mdi:bell-outline', 'mdi:cog-outline', 'mdi:arrow-left', 'mdi:home-outline', 'mdi:weather-partly-cloudy', 'mdi:motion-sensor', 'mdi:window-closed-variant', 'mdi:robot-vacuum', 'mdi:fan', 'mdi:television', 'mdi:speaker', 'mdi:blinds', 'mdi:magnify', 'mdi:close', 'mdi:check', 'mdi:leaf', 'mdi:shield-home-outline']; const o = {}; IC.forEach((k) => { o[k] = 'M2,2L22,22'; }); win.localStorage.setItem('aone_icp', JSON.stringify(o)); } catch (e) { /* ignore */ }   /* 2.0: lekkie ikony (ao-i) tez sprawdzane */
    const src = readFileSync(BUNDLE, 'utf8');
    try { new win.Function(src.replace(/import\.meta\.url/g, '"http://localhost/x.js"').replace(/^\s*export\s+/gm, ''))(); } catch (e) { console.log('BŁĄD wczytania karty:', e.message); process.exit(1); }
    const card = win.document.createElement('aurora-one-card');
    card.setConfig({type: 'custom:aurora-one-card', cfg: CFG});
    win.document.body.appendChild(card);
    card.hass = fakeHass(mode);
    const tiles = {}, pos = {}; let y = 0;
    TILES.forEach(([t, p], i) => { tiles['t' + i] = {t, p: mode === 'missing' ? MISSING(p) : p}; pos['t' + i] = dev === 'phone' ? {x: 0, y, w: 8, h: 6} : {x: (i % 4) * 12, y: Math.floor(i / 4) * 6, w: 12, h: 6}; y += 6; });
    const L = dev === 'phone' ? {cols: 8, rh: 16, pos} : {cols: 48, rows: Math.ceil(TILES.length / 4) * 6, pos};
    card._lyOv = {v: 2, studio: {tiles, tablet: L, desktop: L, phone: L}}; if (card._pg) card._pg.bento = null;
    try { card._tb = dev !== 'phone'; card._pRender(); } catch (e) { errors.push('render: ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
    await wait(300);
    const bad = [];
    TILES.forEach(([t], i) => { const el = card.shadowRoot.querySelector(`.st[data-tid="t${i}"]`); if (!el) bad.push(t + ': nie narysowany'); else if (/Błąd kafelka|Nie udało się/.test(el.textContent)) bad.push(t + ': ' + (el.textContent.match(/Błąd kafelka[^<]{0,80}|Nie udało się[^<]{0,60}/) || [''])[0].trim()); else if (!el.textContent.trim() && !el.querySelector('ha-icon, svg, canvas, img')) bad.push(t + ': pusty'); });
    const errs = [...new Set(errors)].filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x));
    const ok = !bad.length && !errs.length; if (!ok) fails++;
    console.log(`${ok ? 'OK  ' : 'BŁĄD'} ${dev} / ${mode}: ${TILES.length} kafelków${bad.length ? ' | ' + bad.join(', ') : ''}${errs.length ? ' | ' + errs.slice(0, 5).join(' || ') : ''}`);
    /* 2.0: pomijanie zbednych przerysowan (encje przeczytane przez ostatnie rysowanie) */
    if (mode === 'ok' && card._aDepSkip) { const dbad = []; card._pg.bento = null; card._pRender(); const h0 = card._hass, st0 = h0.states;
      const withSt = (k, v) => Object.assign({}, h0, {states: Object.assign({}, st0, {[k]: Object.assign({}, st0[k], {state: v})})});
      card._hass = Object.assign({}, h0, {states: Object.assign({}, st0)}); if (!card._aDepSkip()) dbad.push('ta sama aktualizacja nie pominieta');
      card._hass = withSt('sensor.niewidoczny_licznik', '8'); if (!card._aDepSkip()) dbad.push('zmiana niewidocznej encji nie pominieta');
      card._hass = withSt('sensor.temp', '25.1'); if (card._aDepSkip()) dbad.push('zmiana widocznej encji pominieta!');
      card._hass = h0; if (!card._aDep || card._aDep.used.size < 3) dbad.push('brak zapisu encji');
      if (dbad.length) { fails++; console.log(`BŁĄD ${dev} / pomijanie przerysowań: ${dbad.join(', ')}`); } else console.log(`OK   ${dev} / pomijanie przerysowań (${card._aDep.used.size} encji)`); }
    /* widoki, okna i naglowek widoku (etap 0 planu 2.0) */
    { const VW = ['swiatla', 'osoby', 'kamery', 'sport', 'pogoda', 'kalendarz', 'szkola', 'klimat', 'powietrze', 'baterie', 'multimedia', 'radio', 'tv', 'historia', 'serwer', 'automatyzacje', 'ogrzewanie', 'bramy', 'odkurzacz', 'energia', 'ustawienia', 'zadania', 'guard', 'asystent', 'porzadki', 'system', ['pokoj', 'salon']], vbad = [];
      const step = async (nm, fn) => { const e0 = errors.length; try { await fn(); } catch (e) { vbad.push(nm + ': ' + e.message); return; } await wait(60); const ne = errors.slice(e0).filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); if (ne.length) vbad.push(nm + ': ' + ne[0].slice(0, 140)); };
      for (const v of VW) { const [k, a] = Array.isArray(v) ? v : [v]; await step('widok ' + k, async () => { if (typeof card['_vw_' + k] === 'function') card['_vw_' + k](a || '');   /* blad w widoku (karta go lapie i pokazuje komunikat albo pusta sekcje) */
        card._pOpen(k, a); await wait(80); const vb = card.shadowRoot.getElementById('vb'); if (card._vw && vb && !vb.innerHTML.trim()) throw new Error('pusty widok'); if (vb && /Nie udało się wczytać widoku/.test(vb.textContent)) throw new Error(vb.textContent.trim().slice(0, 100)); const mb = card.shadowRoot.querySelector('[data-a=rpmenu]'); if (mb) { mb.click(); await wait(20); if (!card.shadowRoot.querySelector('.vtmenu')) throw new Error('menu nagłówka się nie otwiera'); mb.click(); } card._pCloseV(); }); }
      const P = [['okno światła', () => { card._aLpOpen('light.salon'); card._aLpClose(); }], ['okno klimatu', () => { card._aCpOpen('climate.klima'); card._aCpClose(); }], ['okno pokoju', () => { card._aRsOpen('salon'); card._aRsClose(); }],
        ['opcje: oczyszczacz', () => { card._aOpOpen('fan.oczyszczacz'); card._aOpClose(); }], ['opcje: odtwarzacz', () => { card._aOpOpen('media_player.glosnik'); card._aOpClose(); }], ['opcje: roleta', () => { card._aOpOpen('cover.roleta'); card._aOpClose(); }], ['opcje: odkurzacz', () => { card._aOpOpen('vacuum.robot'); card._aOpClose(); }],
        ['okno powiadomień', () => { card._aNtOpen(); card._aNtClose(); }], ['harmonogram blokady', () => { card._aLs = {locks: {}}; card._aLsOpen('switch.gniazdko'); const o = card.shadowRoot.querySelector('.aolsw'); if (!o) throw new Error('nie otwiera się'); o.remove(); }],
        ['potwierdzenie', () => { card._aConfAsk('lock', 'unlock', {entity_id: 'lock.zamek'}); const o = card.shadowRoot.querySelector('.aoconf'); if (o) o.remove(); }], ['alarm (próbny)', () => { card._aAlmTest = 1; card._aAlmChk(); if (!card.shadowRoot.querySelector('.aoalm')) throw new Error('brak nakładki'); card._aAlmOff(); }]];
      for (const [nm, fn] of P) await step(nm, fn);
      if (!card.shadowRoot.querySelector('ao-i')) vbad.push('brak lekkich ikon ao-i');
      if (vbad.length) fails++; console.log(`${vbad.length ? 'BŁĄD' : 'OK  '} ${dev} / ${mode}: ${VW.length} widoków, ${P.length} okien${vbad.length ? ' | ' + vbad.slice(0, 6).join(' || ') : ''}`); }
    if (process.env.AO_LANG && mode === 'ok') {   /* tlumaczenie: edytor (kazdy kafelek, kazda zakladka), ustawienia, zdrowie */
      try { card._aoeOpen(); await wait(1200); const A = card._aoe, E = card._stEd; if (A && E) { for (const tid of Object.keys(E.cfg.tiles)) { card._stEdSel(tid); for (const tb of ['c', 's', 'a', 'v']) { A.tab = tb; card._aoePanel(); await wait(15); } } card._stEdSel(null); card._aoePanel(); await wait(30); card._stEdAct && card._stEdAct('cancel'); card._aoeClose(); } } catch (e) { console.log('edytor (tłumaczenie): ' + e.message); }
      try { card._pOpen('ustawienia'); await wait(100); card._pOpen('porzadki'); await wait(100); } catch (e) { /* ignore */ } }
    (win.__aoMiss || new Set()).forEach((x) => MISS.add(x));
    try { await win.happyDOM.close(); } catch (e) { /* ignore */ }
  }
}
if (process.env.AO_LANG) { const L = [...MISS].sort(); console.log(`NIEPRZETŁUMACZONE: ${L.length}`); L.forEach((x) => console.log('  ' + JSON.stringify(x))); }
process.exit(fails ? 1 : 0);

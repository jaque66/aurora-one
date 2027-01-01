/* Aurora One 2.0 – test konfiguracji z integracji (aurora_one/config/*) w happy-dom, z atrapa integracji.
   Sprawdza: przeniesienie ustawien z YAML (administrator, raz), brak przeniesienia dla zwyklego uzytkownika,
   przebudowe po zmianie w integracji, czekanie z przebudowa w trakcie edycji, start z kopii w localStorage.
   Uruchomienie: cd tools/smoke && node cfg.mjs   (korzysta z makeWindow / fakeHass / CFG z smoke.mjs) */
import {readFileSync, writeFileSync, unlinkSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const sm = readFileSync(path.join(HERE, 'smoke.mjs'), 'utf8');
const head = sm.slice(0, sm.indexOf('const TILES = ['));
const tmp = path.join(HERE, '.cfg-tmp.mjs');
writeFileSync(tmp, head + '\nexport {makeWindow, fakeHass, CFG, BUNDLE, errors};\n');
const M = await import(pathToFileURL(tmp).href); unlinkSync(tmp);
const __E = () => { M.errors.length = 0; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* atrapa integracji: magazyn + subskrypcje jak w custom_components/aurora_one/config.py */
function fakeInt(initial) {
  const I = {c: initial || null, subs: [], calls: []};
  I.push = () => I.subs.forEach((f) => f(I.c ? JSON.parse(JSON.stringify(I.c)) : null));
  I.conn = {
    subscribeMessage: async (cb, m) => { I.calls.push(m.type + ':' + m.dashboard); if (m.type !== 'aurora_one/config/subscribe') return () => {}; I.subs.push(cb); setTimeout(() => cb(I.c ? JSON.parse(JSON.stringify(I.c)) : null), 5); return () => { I.subs = I.subs.filter((x) => x !== cb); }; },
    subscribeEvents: async () => () => {}, sendMessagePromise: async () => ({}),
  };
  I.callWS = async (m) => { I.calls.push(m.type); if (m.type === 'aurora_one/config/set') { if (I.c && m.rev != null && m.rev !== I.c.rev) { const e = new Error('configuration changed elsewhere'); e.code = 'conflict'; throw e; } (I.bak = I.bak || []).push(I.c); I.c = {cfg: m.cfg, opts: m.opts || (I.c || {}).opts || {}, rev: ((I.c || {}).rev || 0) + 1, at: Date.now() / 1000, src: m.src}; setTimeout(I.push, 5); return I.c; }
    if (m.type === 'aurora_one/config/backups') return (I.bak || []).filter(Boolean).map((b) => ({at: b.at, rev: b.rev, src: b.src, rooms: (b.cfg.rooms || []).length})).reverse();
    if (m.type === 'aurora_one/config/restore') { const b = (I.bak || []).find((x) => x && x.at === m.at); I.bak.push(I.c); I.c = Object.assign({}, b, {rev: I.c.rev + 1, src: 'restore'}); setTimeout(I.push, 5); return I.c; }
    if (m.type === 'aurora_one/config/migrate') { if (I.c) return {migrated: false, config: I.c}; I.c = {cfg: m.cfg, opts: m.opts, rev: 1, at: 1, src: 'migration'}; setTimeout(I.push, 5); return {migrated: true, config: I.c}; } return m && m.type === 'frontend/get_system_data' ? {value: null} : []; };
  return I;
}

function load(win) {
  const src = readFileSync(M.BUNDLE, 'utf8');
  new win.Function(src.replace(/import\.meta\.url/g, '"http://localhost/x.js"').replace(/^\s*export\s+/gm, ''))();
}
function mk(win, I, admin, yaml) {
  const h = M.fakeHass('ok'); h.user = Object.assign({}, h.user, {is_admin: admin}); h.connection = I.conn; h.callWS = I.callWS;
  const card = win.document.createElement('aurora-one-card'); card.setConfig(yaml); win.document.body.appendChild(card); card.hass = h; return card;
}
const rooms = (card) => ((card._config.cfg || {}).rooms || []).map((r) => r.id).join(',');
let fails = 0; const res = [];
const check = (name, ok, info) => { if (!ok) fails++; res.push(`${ok ? 'OK  ' : 'BŁĄD'} ${name}${info ? ' (' + info + ')' : ''}`); };
const YAML = {type: 'custom:aurora-one-card', cfg: M.CFG, studio_theme: 'dark', mode: 'x'};

{ /* 1. administrator, integracja bez konfiguracji -> przeniesienie */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt(null); const card = mk(win, I, true, YAML); await wait(400);
  check('przeniesienie z YAML (administrator)', I.calls.includes('aurora_one/config/migrate') && I.c && I.c.src === 'migration', I.calls.join(' '));
  check('opcje bez type/cfg/mode', I.c && I.c.opts && I.c.opts.studio_theme === 'dark' && !('type' in I.c.opts) && !('cfg' in I.c.opts) && !('mode' in I.c.opts), JSON.stringify(I.c && I.c.opts));
  check('kopia w localStorage', !!win.localStorage.getItem('aone_cfg:aurora-one-test'));
  /* 2. zmiana w integracji -> przebudowa z nowymi pokojami */
  I.c = Object.assign({}, I.c, {cfg: Object.assign({}, I.c.cfg, {rooms: [{id: 'nowy', name: 'Nowy'}]}), rev: 2}); I.push(); await wait(400);
  check('przebudowa po zmianie w integracji', rooms(card) === 'nowy', rooms(card));
  /* 3. w trakcie edycji - czeka, potem przebudowa */
  card._stEd = {dev: 'tablet', cfg: {tiles: {}}}; I.c = Object.assign({}, I.c, {cfg: Object.assign({}, I.c.cfg, {rooms: [{id: 'drugi', name: 'Drugi'}]}), rev: 3}); I.push(); await wait(200);
  check('w trakcie edycji bez przebudowy', rooms(card) === 'nowy' && card._aCfgPend === true, rooms(card));
  card._stEd = null; card.hass = card._hass; await wait(300);
  check('po edycji przebudowa', rooms(card) === 'drugi', rooms(card));
  const E = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('bez błędów w konsoli', !E.length, E.slice(0, 3).join(' || '));
  /* 4. nowa strona: start z kopii w localStorage (zanim odpowie integracja) */
  const ls = win.localStorage.getItem('aone_cfg:aurora-one-test'); const win2 = M.makeWindow(1280, 800); win2.localStorage.setItem('aone_cfg:aurora-one-test', ls); load(win2);
  const c2 = win2.document.createElement('aurora-one-card'); c2.setConfig(YAML);
  check('start z kopii (bez czekania)', rooms(c2) === 'drugi', rooms(c2));
}
{ /* 5. zwykly uzytkownik -> bez przeniesienia, dziala na YAML */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt(null); const card = mk(win, I, false, YAML); await wait(400);
  check('zwykły użytkownik nie przenosi', !I.calls.includes('aurora_one/config/migrate') && rooms(card) === M.CFG.rooms.map((r) => r.id).join(','));
}
{ /* 6. integracja bez API (1.x) -> YAML */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt(null); I.conn.subscribeMessage = async () => { throw new Error('unknown_command'); }; const card = mk(win, I, true, YAML); await wait(300);
  check('starsza integracja: zostaje YAML', rooms(card) === M.CFG.rooms.map((r) => r.id).join(','));
}
{ /* 7. szkic z kreatora (draft) nie bierze konfiguracji z integracji */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: {rooms: [{id: 'z', name: 'Z'}]}, opts: {}, rev: 5}); const card = mk(win, I, true, Object.assign({}, YAML, {draft: true})); await wait(300);
  check('szkic kreatora: własna konfiguracja', rooms(card) === M.CFG.rooms.map((r) => r.id).join(','), rooms(card));
}
{ /* 8. YAML z samym type: konfiguracja z integracji, kreator sie nie pokazuje; pusta integracja -> kreator */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: M.CFG, opts: {}, rev: 1}); const card = mk(win, I, true, {type: 'custom:aurora-one-card'}); await wait(500);
  check('samo type: pokoje z integracji, bez kreatora', rooms(card) === M.CFG.rooms.map((r) => r.id).join(',') && !card.shadowRoot.getElementById('awst'), rooms(card));
  const win2 = M.makeWindow(1280, 800); load(win2); const I2 = fakeInt(null); const c2 = mk(win2, I2, true, {type: 'custom:aurora-one-card'}); const early = c2._awNeeded(); await wait(500);
  check('pusta integracja: kreator po odpowiedzi (nie przed)', early === false && c2._awNeeded() === true, early + ' / ' + c2._awNeeded());
}
{ __E(); /* 9. Ustawienia domu: edycja i zapis do integracji */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: JSON.parse(JSON.stringify(M.CFG)), opts: {}, rev: 4, at: 100, src: 'migration'}); const card = mk(win, I, true, {type: 'custom:aurora-one-card'}); await wait(400);
  card._pOpen('dom'); await wait(300); const R = card.shadowRoot, q = (s2) => R.querySelector(s2), clk = (s2) => { const b = q(s2); if (!b) throw new Error('brak ' + s2); b.click(); };
  check('widok Ustawienia domu', !!q('#usdo .aohsg') && !!q('.usl.hh .usact.h [data-hs="save"]') && !q('.aohsft') && /Salon/.test(q('.aohs').textContent), (q('#vb') || {}).textContent ? q('#vb').textContent.slice(0, 80) : 'pusty');
  clk('[data-hs="tab"][data-v="out"]'); await wait(50); const inp = q('[data-hf="out.t"]'); inp.value = 'sensor.wilg'; inp.dispatchEvent(new win.Event('change', {bubbles: true})); await wait(50);
  check('zmiana pola + podpowiedź nazwy', card._aHs.d.out.t === 'sensor.wilg' && card._aHs.dirty && /wilg/.test((q('[data-hf="out.t"]').nextElementSibling || {}).textContent || ''), (q('[data-hf="out.t"]').nextElementSibling || {}).textContent);
  check('lista podpowiedzi encji', !!q('datalist#aohsdl-sensor') && q('datalist#aohsdl-sensor').children.length >= 3);
  clk('[data-hs="tab"][data-v="rooms"]'); await wait(50); clk('[data-hs="radd"]'); await wait(50); const nm = q('[data-hf="name"]'); nm.value = 'Gabinet'; nm.dispatchEvent(new win.Event('change', {bubbles: true})); await wait(50);
  const dv = q('[data-hs="add"][data-p="dev"]'); dv.click(); await wait(30); const de = q('[data-hf="dev"][data-hi="0"][data-hj2="0"]'); de.value = 'light.salon'; de.dispatchEvent(new win.Event('change', {bubbles: true})); await wait(30);
  clk('[data-hs="rooms"]'); await wait(30); const n0 = card._aHs.d.rooms.length; clk(`[data-hs="rmv"][data-v="${n0 - 1}"][data-d="-1"]`); await wait(30);
  check('nowy pokój z urządzeniem, przesunięty w górę', card._aHs.d.rooms[n0 - 2].name === 'Gabinet' && (card._aHs.d.rooms[n0 - 2].dev[0] || [])[0] === 'light.salon', JSON.stringify(card._aHs.d.rooms.map((r) => r.name)));
  clk('[data-hs="save"]'); await wait(400);
  check('zapis do integracji z wersją', I.c.rev === 5 && I.c.src === 'editor' && I.c.cfg.out.t === 'sensor.wilg' && I.c.cfg.rooms.some((r) => r.name === 'Gabinet'), 'rev ' + I.c.rev);
  check('po zapisie karta ma nowe pokoje (po zamknięciu widoku)', (card._pCloseV(), await wait(300), rooms(card).indexOf('pokoj_') >= 0), rooms(card));
  card._pOpen('dom'); await wait(300); clk('[data-hs="tab"][data-v="json"]'); await wait(30); const ta = q('[data-hj]'); const o = JSON.parse(ta.value); o.calDays = 9; ta.value = JSON.stringify(o); ta.dispatchEvent(new win.Event('input', {bubbles: true}));
  I.c = Object.assign({}, I.c, {rev: 77}); /* zmiana z innego urzadzenia w miedzyczasie */ clk('[data-hs="save"]'); await wait(200);
  check('konflikt wersji – bez nadpisania', I.c.rev === 77 && /innym urządzeniu/.test(card._aHs.msg), card._aHs.msg);
  ta.value = '{zly json'; ta.dispatchEvent(new win.Event('input', {bubbles: true})); clk('[data-hs="save"]'); await wait(50);
  check('błędny JSON – komunikat', /Błąd w JSON/.test(card._aHs.msg), card._aHs.msg);
  card._aHs.json = null; clk('[data-hs="undo"]'); await wait(30); clk('[data-hs="tab"][data-v="bak"]'); await wait(200);
  const rb = q('[data-hs="restore"]'); check('lista kopii', !!rb && R.querySelectorAll('[data-hs="restore"]').length >= 1);
  rb.click(); await wait(20); q('[data-hs="restore"]').click(); await wait(300);
  check('przywrócenie kopii', I.c.src === 'restore', I.c.src);
  const E2 = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('edytor bez błędów w konsoli', !E2.length, E2.slice(0, 3).join(' || '));
}
{ __E(); /* 10. panel Aurora One: kopie ustawien, przywracanie, eksport/import z ustawieniami */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: {rooms: [{id: 'a', name: 'A'}]}, opts: {}, rev: 2, at: 50, src: 'editor'}); I.bak = [{cfg: {rooms: []}, opts: {}, rev: 1, at: 10, src: 'migration'}];
  const h = M.fakeHass('ok'); h.connection = I.conn; const base = I.callWS; let layoutSet = null;
  h.callWS = async (m) => { if (m.type === 'lovelace/dashboards/list') return [{id: 'd1', url_path: 'dom-test', title: 'Dom', mode: 'storage'}]; if (m.type === 'lovelace/config') return {views: [{path: 'home', cards: [{type: 'custom:aurora-one-card'}]}]}; if (m.type === 'frontend/get_system_data') return {value: m.key.indexOf('aurora_bak') === 0 ? [] : {v: 2, studio: {tiles: {}}}}; if (m.type === 'frontend/set_system_data') { if (m.key.indexOf('aurora_layout') === 0) layoutSet = m.value; return null; } return base(m); };
  const P = win.document.createElement('aurora-one-panel'); P.hass = h; win.document.body.appendChild(P); await wait(300); const q = (x) => P.shadowRoot.querySelector(x);
  const bb = q('[data-a="bak"]'); bb && bb.click(); await wait(300);
  check('panel: kopie ustawień w oknie kopii', /Ustawienia domu \(integracja\)/.test(q('.bak').textContent) && P.shadowRoot.querySelectorAll('[data-a="baksrs"]').length === 1, q('.bak') ? q('.bak').textContent.slice(0, 120) : 'brak okna');
  q('[data-a="baksrs"]').click(); await wait(30); q('[data-a="baksok"]').click(); await wait(300);
  check('panel: przywrócenie kopii ustawień', I.c.src === 'restore' && I.c.cfg.rooms.length === 0, I.c.src);
  let blobTxt = ''; win.URL.createObjectURL = (b) => { b.text().then((t) => { blobTxt = t; }); return 'blob:x'; }; win.URL.revokeObjectURL = () => {};
  q('[data-a="bakexp"]').click(); await wait(300);
  check('panel: eksport zawiera ustawienia', /"settings"/.test(blobTxt) && /"layout"/.test(blobTxt), blobTxt.slice(0, 60));
  const f = q('#bakf'); const file = new win.File([JSON.stringify({aurora_one: 1, settings: {cfg: {rooms: [{id: 'imp', name: 'Imp'}]}, opts: {}}, layout: {v: 2, studio: {tiles: {x: 1}}}})], 'a.json', {type: 'application/json'});
  q('[data-a="bakimp"]').click(); Object.defineProperty(f, 'files', {value: [file], configurable: true}); f.onchange(); await wait(400);
  check('panel: import ustawień i układu', I.c.cfg.rooms[0].id === 'imp' && layoutSet && layoutSet.studio.tiles.x === 1, JSON.stringify(I.c.cfg.rooms));
  const E3 = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('panel bez błędów w konsoli', !E3.length, E3.slice(0, 3).join(' || '));
}
{ __E(); /* 11. Wyczysc YAML: w kartach Aurora One zostaje type (i mode), kopia calej konfiguracji przed zmiana */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: JSON.parse(JSON.stringify(M.CFG)), opts: {studio_theme: 'dark'}, rev: 3, at: 1, src: 'migration'}); const base = I.callWS; let saved = null, bak = null;
  const LC = {views: [{path: 'home', cards: [Object.assign({}, YAML)]}, {path: 'wygaszacz', cards: [Object.assign({}, YAML, {mode: 'saver'})]}, {path: 'inne', cards: [{type: 'entities', cfg: 'nie ruszac'}]}]};
  I.callWS = async (m) => { if (m.type === 'lovelace/config') return JSON.parse(JSON.stringify(LC)); if (m.type === 'lovelace/config/save') { saved = m.config; return null; } if (m.type === 'frontend/set_system_data' && /^aurora_yamlbak:/.test(m.key)) { bak = m.value; return null; } return base(m); };
  const card = mk(win, I, true, YAML); await wait(400); card._pOpen('dom'); await wait(300); const q = (x) => card.shadowRoot.querySelector(x);
  check('przycisk Wyczyść YAML widoczny', !!q('[data-hs="yaml"]'));
  q('[data-hs="yaml"]').click(); await wait(30); check('Wyczyść YAML pyta o potwierdzenie', !saved && /Na pewno/.test(q('[data-hs="yaml"]').textContent)); q('[data-hs="yaml"]').click(); await wait(300);
  const c0 = saved && saved.views[0].cards[0], c1 = saved && saved.views[1].cards[0], c2 = saved && saved.views[2].cards[0];
  check('YAML: zostaje type (i mode wygaszacza), inne karty bez zmian', c0 && JSON.stringify(c0) === '{"type":"custom:aurora-one-card","mode":"x"}' && c1.mode === 'saver' && !c1.cfg && c2.cfg === 'nie ruszac', JSON.stringify(saved && saved.views.map((v) => v.cards[0])).slice(0, 160));
  check('kopia konfiguracji przed czyszczeniem', bak && bak.config.views[0].cards[0].cfg && !q('[data-hs="yaml"]'));
}
/* ===== etap 3: pokoje z obszarow HA ===== */
const areaHass = (admin) => { const h = M.fakeHass('ok'); h.user = Object.assign({}, h.user, {is_admin: admin});
  const S = h.states, add = (e, st, at) => { S[e] = {entity_id: e, state: st, attributes: Object.assign({friendly_name: e.split('.')[1]}, at || {}), last_changed: new Date().toISOString(), last_updated: new Date().toISOString(), context: {}}; };
  add('sensor.kuchnia_t', '21.5', {device_class: 'temperature', unit_of_measurement: '°C', friendly_name: 'Kuchnia temperatura'}); add('light.kuchnia_sufit', 'on', {friendly_name: 'Kuchnia Sufit', supported_color_modes: ['brightness']}); add('binary_sensor.kuchnia_ruch', 'off', {device_class: 'motion'});
  add('sensor.ogrod_t', '5', {device_class: 'temperature', unit_of_measurement: '°C'}); add('light.strych_lampa', 'off', {friendly_name: 'Strych Lampa'});
  h.floors = {parter: {floor_id: 'parter', name: 'Parter', level: 0}, pietro: {floor_id: 'pietro', name: 'Piętro', level: 1}};
  h.areas = {salon: {area_id: 'salon', name: 'Salon', floor_id: 'parter'}, kuchnia: {area_id: 'kuchnia', name: 'Kuchnia', floor_id: 'parter', icon: 'mdi:chef-hat'}, strych: {area_id: 'strych', name: 'Strych', floor_id: 'pietro'}, ogrod: {area_id: 'ogrod', name: 'Ogród'}, pusty: {area_id: 'pusty', name: 'Pusty'}};
  h.devices = {d1: {id: 'd1', area_id: 'kuchnia'}};
  h.entities = {'sensor.temp': {entity_id: 'sensor.temp', area_id: 'salon'}, 'light.salon': {entity_id: 'light.salon', area_id: 'salon'}, 'media_player.tv': {entity_id: 'media_player.tv', area_id: 'salon'}, 'binary_sensor.ruch': {entity_id: 'binary_sensor.ruch', area_id: 'salon'},
    'sensor.kuchnia_t': {entity_id: 'sensor.kuchnia_t', device_id: 'd1'}, 'light.kuchnia_sufit': {entity_id: 'light.kuchnia_sufit', device_id: 'd1'}, 'binary_sensor.kuchnia_ruch': {entity_id: 'binary_sensor.kuchnia_ruch', device_id: 'd1'},
    'sensor.ogrod_t': {entity_id: 'sensor.ogrod_t', area_id: 'ogrod'}, 'light.strych_lampa': {entity_id: 'light.strych_lampa', area_id: 'strych'}};
  return h; };
{ __E(); /* 12. pokoj z obszaru: puste pola z obszaru, reczne wygrywaja, nowe urzadzenie pojawia sie samo */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: {rooms: [{id: 'k', area: 'kuchnia'}, {id: 's', area: 'salon', name: 'Mój salon', t: 'sensor.wilg', dev: [['light.lampa', 'Lampa', 'mdi:lamp']]}, {id: 'st', area: 'strych'}]}, opts: {}, rev: 1}); const h = areaHass(true); h.connection = I.conn; h.callWS = I.callWS;
  [['light.panel_led', 'Panel LED'], ['light.hdmi_sync_box_2', 'Ambient light strip'], ['light.hdmi_sync_box_screen_sync', 'Ambient light strip Screen sync'], ['switch.kiosk_ekran', 'Kiosk ekran']].forEach(([e, n]) => { h.states[e] = {entity_id: e, state: 'off', attributes: {friendly_name: n}, last_changed: '', last_updated: '', context: {}}; h.entities[e] = {entity_id: e, area_id: 'strych'}; });
  ['switch.oczy_blokada', 'fan.oczy', 'light.oczy_indicator'].forEach((e) => { h.states[e] = {entity_id: e, state: 'off', attributes: {friendly_name: e}, last_changed: '', last_updated: '', context: {}}; h.entities[e] = {entity_id: e, device_id: 'd2'}; }); h.devices.d2 = {id: 'd2', area_id: 'kuchnia'};
  const card = win.document.createElement('aurora-one-card'); card.setConfig({type: 'custom:aurora-one-card'}); win.document.body.appendChild(card); card.hass = h; await wait(500);
  let R = card._roomsL();
  const k = R.find((r) => r.id === 'k') || {}, s2 = R.find((r) => r.id === 's') || {};
  check('obszar: nazwa, ikona, czujniki i urządzenia z obszaru (także przez urządzenie)', k.name === 'Kuchnia' && k.icon === 'mdi:chef-hat' && k.t === 'sensor.kuchnia_t' && k.occ === 'binary_sensor.kuchnia_ruch' && (k.dev || []).length === 2 && k.dev[0][0] === 'light.kuchnia_sufit', JSON.stringify(k).slice(0, 200));
  check('obszar: ręczne pola wygrywają, ręczna lista urządzeń zastępuje', s2.name === 'Mój salon' && s2.t === 'sensor.wilg' && s2.occ === 'binary_sensor.ruch' && s2.dev.length === 1 && s2.dev[0][0] === 'light.lampa' && (s2.mp || [])[0] === 'media_player.tv', JSON.stringify(s2).slice(0, 200));
  check('obszar: piętro z HA', k.floor === 'parter');
  { const D3 = ((R.find((r) => r.id === 'st') || {}).dev || []).map((d) => d[0]); check('obszar: Panel LED i listwa HDMI są, tryb Screen sync i kiosk nie', D3.includes('light.panel_led') && D3.includes('light.hdmi_sync_box_2') && !D3.includes('light.hdmi_sync_box_screen_sync') && !D3.includes('switch.kiosk_ekran'), JSON.stringify(D3)); }
  check('obszar: ustawienia urządzeń (blokada, wskaźnik) poza listą, wentylator jest', (k.dev || []).every((d) => !/oczy_blokada|oczy_indicator/.test(d[0])) && (k.dev || []).some((d) => d[0] === 'fan.oczy'), JSON.stringify(k.dev));
  const h2 = Object.assign({}, h, {entities: Object.assign({}, h.entities, {'light.lampa': {entity_id: 'light.lampa', area_id: 'kuchnia'}})}); card.hass = h2; await wait(400); R = card._roomsL();
  check('nowe urządzenie w obszarze pojawia się samo', ((R.find((r) => r.id === 'k') || {}).dev || []).length === 3, JSON.stringify((R.find((r) => r.id === 'k') || {}).dev));
  check('ustawienia w integracji bez zmian (tylko odwołanie do obszaru)', JSON.stringify(I.c.cfg.rooms[0]) === '{"id":"k","area":"kuchnia"}');
  const E4 = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('pokoje z obszarów bez błędów', !E4.length, E4.slice(0, 3).join(' || '));
}
{ __E(); /* 13. szybki start (administrator) */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt(null); const h = areaHass(true); h.connection = I.conn; const base = I.callWS; let dashSaved = null; h.callWS = async (m) => { if (m.type === 'lovelace/config/save') { dashSaved = m.config; return null; } if (m.type === 'lovelace/config') return {views: []}; return base(m); };
  const card = win.document.createElement('aurora-one-card'); card.setConfig({type: 'custom:aurora-one-card'}); win.document.body.appendChild(card); card.hass = h; await wait(600);
  const qb = card.shadowRoot.querySelector('#awst [data-aw="quick"]'); check('ekran startowy: przycisk Gotowe od razu', !!qb);
  qb && qb.click(); await wait(600); const C = I.c && I.c.cfg;
  check('szybki start: pokoje z obszarów, piętra po kolei, bez ogrodu i pustych', C && JSON.stringify(C.rooms.map((r) => r.area)) === '["kuchnia","salon","strych"]', C && JSON.stringify(C.rooms.map((r) => r.area)));
  check('szybki start: pokoje tylko jako odwołania do obszarów', C && C.rooms.every((r) => !r.dev && !r.t && r.area && r.name), C && JSON.stringify(C.rooms[0]));
  check('szybki start: temperatura na zewnątrz z ogrodu, pogoda', C && C.out && C.out.t === 'sensor.ogrod_t' && C.out.weather === 'weather.home', C && JSON.stringify(C.out));
  check('szybki start: zapis w integracji, YAML bez zmian', I.c && I.c.src === 'wizard' && !dashSaved);
  await wait(400); check('szybki start: dashboard zamiast ekranu startowego', !card.shadowRoot.querySelector('#awst') || card.shadowRoot.querySelector('#awst').style.display === 'none' || !card.shadowRoot.querySelector('#awst').innerHTML, card.shadowRoot.querySelector('#awst') ? 'ekran startowy nadal' : '');
}
{ __E(); /* 14. uzytkownik bez uprawnien, brak konfiguracji -> dashboard z obszarow bez zapisu */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt(null); const h = areaHass(false); h.connection = I.conn; h.callWS = I.callWS;
  const card = win.document.createElement('aurora-one-card'); card.setConfig({type: 'custom:aurora-one-card'}); win.document.body.appendChild(card); card.hass = h; await wait(800);
  check('bez uprawnień: pokoje z obszarów, bez zapisu', ((card._config.cfg || {}).rooms || []).length === 3 && !I.calls.includes('aurora_one/config/set') && !card.shadowRoot.querySelector('#awst'), ((card._config.cfg || {}).rooms || []).length + ' ' + I.calls.filter((x) => /aurora_one/.test(x)).join(','));
}
{ __E(); /* 15. Panel pokoju domyslnym widokiem pokoju (bez wlasnego szablonu) */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: JSON.parse(JSON.stringify(M.CFG)), opts: {}, rev: 1}); const card = mk(win, I, true, {type: 'custom:aurora-one-card'}); await wait(500);
  card._pOpen('pokoj', 'salon'); await wait(500); const v = card._vw || {};
  { const r0 = card._roomsL()[0]; const e0 = 'light.hdmi_sync_box_2'; card._hass.states[e0] = {entity_id: e0, state: 'off', attributes: {friendly_name: 'Ambient light strip'}, last_changed: '', last_updated: '', context: {}}; r0.dev = (r0.dev || []).concat([[e0, 'Listwa', 'mdi:led-strip']]); check('Panel pokoju: listwa HDMI do wyboru w Oświetleniu', card._aRpCand(r0.id, 'light').includes(e0)); }
  check('pokój bez szablonu otwiera Panel pokoju', v.k === 'studiov' && v.a === 'rtpl:salon' && !!card.shadowRoot.querySelector('#vb .st'), JSON.stringify(v) + ' kafelki: ' + card.shadowRoot.querySelectorAll('#vb .st').length + ' | ' + (card.shadowRoot.querySelector('#vb') || {}).textContent.slice(0, 120) + ' | PXo=' + !!card._stoPXo);
  const E5 = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('Panel pokoju bez błędów', !E5.length, E5.slice(0, 3).join(' || '));
}
{ __E(); /* 16. kreator: pola niezmienione = na biezaco z obszaru, zmienione - zapisane */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt(null); const h = areaHass(true); h.connection = I.conn; const base = I.callWS; h.callWS = async (m) => { if (m.type === 'lovelace/config/save') return null; if (m.type === 'lovelace/config') return {views: []}; return base(m); };
  const card = win.document.createElement('aurora-one-card'); card.setConfig({type: 'custom:aurora-one-card'}); win.document.body.appendChild(card); card.hass = h; await wait(500);
  card._awOpen(); const W = card._aw; W.areas = ['kuchnia', 'salon']; card._awAct('next'); W.P.cfg.rooms.find((r) => r.area === 'salon').t = 'sensor.wilg'; W.step = 4; await card._awCreate(); await wait(300);
  const R = (I.c && I.c.cfg.rooms) || [], k = R.find((r) => r.area === 'kuchnia') || {}, s2 = R.find((r) => r.area === 'salon') || {};
  check('kreator: niezmienione pola pokoju zostają z obszaru', !('t' in k) && !('dev' in k) && !('occ' in k) && k.name === 'Kuchnia', JSON.stringify(k));
  check('kreator: zmienione w kreatorze pole zapisane', s2.t === 'sensor.wilg', JSON.stringify(s2));
  check('kreator: listy temperatur liczone z pełnych pokoi', (I.c.cfg.temps || []).length === 2, JSON.stringify(I.c.cfg.temps));
  try { card._awClose(true); } catch (e) { /* ignore */ }
}
{ __E(); /* 17. wlasny motyw: zmienne na #root, edytor, eksport/import, kontrast dla losowych kolorow */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: JSON.parse(JSON.stringify(M.CFG)), opts: {}, rev: 1}); const card = mk(win, I, true, {type: 'custom:aurora-one-card'}); await wait(400);
  card._aMotif = () => 'own'; card._pStoDark = () => false; const O = {base: 'material', light: {acc: '#ffd400', bg: '#fff8e0', card: '#fffdf5'}, dark: {acc: '#ff8800', bg: '#101010', card: '#202020'}};
  card._aOwn = () => win.aoOwnNorm ? win.aoOwnNorm(O) : O; card._pTb(); card._pRender(); await wait(300); const rt = card.shadowRoot.getElementById('root');
  check('własny motyw: kafelek i baza Material na #root', rt && rt.style.getPropertyValue('--s-card') === '#fffdf5' && rt.classList.contains('mo-my') && rt.classList.contains('mo-own'), rt && rt.className);
  card._pOpen('ustawienia'); await wait(300); const vb = card.shadowRoot.querySelector('#vb'), h = vb ? vb.innerHTML : '';
  const sub = (vb && [...vb.querySelectorAll('[data-a]')].find((b) => /Wygl/.test(b.textContent))) || null; if (sub) { sub.click(); await wait(300); }
  const H = card.shadowRoot.querySelector('#vb') ? card.shadowRoot.querySelector('#vb').innerHTML : '';
  check('własny motyw: edytor w Ustawieniach (kolory, eksport, import)', /data-own="light.acc"/.test(H) && /aoownexp/.test(H) && /aoownimp/.test(H), sub ? 'podstrona: ' + sub.textContent.trim().slice(0, 30) : 'brak podstrony Wygląd; ' + h.slice(0, 120));
  const T = new Function(readFileSync(path.join(HERE, '../../src/theme.js'), 'utf8') + ';return {aoOwnNorm, aoOwnCheck};')();
  check('własny motyw: import odrzuca złe kolory', T.aoOwnNorm({base: 'x', light: {acc: 'red', bg: '#12345', card: '#ABCDEF'}}).light.card === '#abcdef' && T.aoOwnNorm({base: 'x', light: {acc: 'red'}}).light.acc === '#2f6fd6' && T.aoOwnNorm({base: 'x'}).base === 'studio');
  let worst = 99, wc = ''; const rnd = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  for (let i = 0; i < 2000; i++) { const X = {base: i % 2 ? 'material' : 'studio', light: {acc: rnd(), bg: rnd(), card: rnd()}, dark: {acc: rnd(), bg: rnd(), card: rnd()}}; for (const dk of [false, true]) T.aoOwnCheck(X, dk).forEach((c) => { const r = c.cr / c.min; if (r < worst) { worst = r; wc = c.n + ' ' + c.cr.toFixed(2) + ' ' + JSON.stringify(X[dk ? 'dark' : 'light']); } }); }
  check('własny motyw: kontrast zachowany dla 2000 losowych zestawów', worst >= 1, wc);
}
{ __E(); /* 18. zdrowie systemu: kopie, naprawy, integracje, dysk, aktualizacje, baterie, urzadzenia offline -> dzwonek i zakladka Przeglad */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: JSON.parse(JSON.stringify(M.CFG)), opts: {}, rev: 1}); const card = mk(win, I, true, {type: 'custom:aurora-one-card'}); await wait(400);
  const h = card._hass, old = new Date(Date.now() - 9 * 86400e3).toISOString(), mkS = (e, st, at, lc) => { h.states[e] = {entity_id: e, state: st, attributes: at || {}, last_changed: lc || new Date().toISOString(), last_updated: lc || new Date().toISOString(), context: {id: 'x'}}; };
  mkS('update.router_fw', 'on', {title: 'Router', installed_version: '1.0', latest_version: '1.1'}); mkS('sensor.czujnik_bat', '7', {device_class: 'battery', friendly_name: 'Czujnik drzwi'});
  mkS('sensor.stary_t', 'unavailable', {friendly_name: 'Stary termometr'}, new Date(Date.now() - 3 * 86400e3).toISOString()); mkS('sensor.nowy_t', 'unavailable', {friendly_name: 'Świeży'}, new Date().toISOString());
  h.entities = Object.assign({}, h.entities, {'sensor.stary_t': {entity_id: 'sensor.stary_t', device_id: 'dv1'}, 'sensor.nowy_t': {entity_id: 'sensor.nowy_t', device_id: 'dv2'}}); h.devices = Object.assign({}, h.devices, {dv1: {id: 'dv1', name: 'Termometr strych'}, dv2: {id: 'dv2', name: 'Termometr nowy'}});
  const base = h.callWS, calls = []; h.callWS = async (m) => { calls.push(m.type);
    if (m.type === 'backup/info') return {backups: [{date: old}], last_completed_automatic_backup: old, last_attempted_automatic_backup: new Date().toISOString(), state: 'idle'};
    if (m.type === 'repairs/list_issues') return {issues: [{domain: 'cloud', issue_id: 'a', translation_key: 'subscription_expired', severity: 'warning', ignored: false}, {domain: 'x', issue_id: 'b', translation_key: 'ign', severity: 'warning', ignored: true}]};
    if (m.type === 'config_entries/get') return [{entry_id: '1', domain: 'zly', title: 'Zła integracja', state: 'setup_retry', disabled_by: null}, {entry_id: '2', domain: 'ok', title: 'OK', state: 'loaded'}];
    if (m.type === 'supervisor/api') return {disk_free: 2.1, disk_total: 64};
    if (m.type === 'backup/generate_with_automatic_settings') return {backup_job_id: 'j'};
    return base(m); };
  card._aHlA = null; card._aHlM = null; card._aMzM = null; card._issues(); await wait(300); const H = card._aHlItems(), K = (k) => H.find((x) => x.k === k) || {};
  check('zdrowie: kopia nieaktualna i nieudana próba', K('bak').sev === 1 && /9 dni/.test(K('bak').sub) && /nieudana/.test(K('bak').sub), JSON.stringify(K('bak')));
  check('zdrowie: naprawy bez zignorowanych, integracja z błędem, mały dysk', K('rep').L.length === 1 && K('int').L.length === 1 && K('int').L[0][0] === 'Zła integracja' && K('disk').sev === 1, JSON.stringify([K('rep').sub, K('int').sub, K('disk').sub]));
  check('zdrowie: aktualizacja (informacja), słaba bateria, offline > 24 godz.', K('upd').n === 1 && K('upd').sev === 0 && K('bat').L.some((x) => x[0] === 'Czujnik drzwi') && K('off').L.length === 1 && K('off').L[0][0] === 'Termometr strych', JSON.stringify([K('upd').sub, K('bat').sub, K('off').L]));
  const iss = card._issues().filter((x) => x.cat === 'SYSTEM'); check('zdrowie: sprawy w powiadomieniach (dzwonek), bez aktualizacji', iss.length === 6 && iss.every((x) => x.go === 'system') && !iss.some((x) => /Aktualiz/.test(x.text)), iss.map((x) => x.text).join(' | '));
  card._pOpen('porzadki'); await wait(600); const vb = card.shadowRoot.querySelector('#vb'), tx = vb ? vb.textContent : '';
  check('porządki: dawny skrót otwiera zakładkę w System', card._vw.k === 'system' && /Porządki w encjach/.test(tx) && /Osierocone/.test(tx) && !/Zdrowie systemu|Integracje z błędem/.test(tx) && vb.querySelector('.sytb .on').dataset.v === 'cln', tx.slice(0, 200));
  vb.querySelector('.sytb [data-v=""]').click(); await wait(200); const t2 = vb.textContent; check('System: przejął zdrowie systemu bez powtórek', /Kopia zapasowa nieaktualna/.test(t2) && /Zła integracja/.test(t2) && /Czujnik drzwi/.test(t2) && /Termometr strych/.test(t2) && (t2.match(/Zła integracja/g) || []).length === 1, t2.slice(0, 300));
  vb.querySelector('[data-a="sytab"][data-v="unav"]').click(); await wait(200); check('System: Wyłącz / ukryj prowadzi do niedostępnych', (vb.querySelector('.aoclt .on') || {dataset: {}}).dataset.v === 'unav', vb.textContent.slice(0, 200));
  const nu = {is_admin: false}; card._hass = Object.assign({}, h, {user: Object.assign({}, h.user, nu)}); card._aMzM = null; check('zdrowie: bez uprawnień – brak spraw systemowych', !card._issues().some((x) => x.cat === 'SYSTEM') && card._aHlSys() === null);
  const E8 = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('zdrowie: bez błędów', !E8.length, E8.slice(0, 3).join(' || '));
}
{ __E(); /* 19. edytor: na miejscu z panelem z prawej (tablet), wlasna ikona encji, przelacznik trybu */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: JSON.parse(JSON.stringify(M.CFG)), opts: {}, rev: 1}); const card = mk(win, I, true, {type: 'custom:aurora-one-card'}); await wait(400);
  win.localStorage.setItem('aone_ed_mode', 'ip'); card._aoeOpen(); await wait(1500); const A = card._aoe || {}, rt = card.shadowRoot.getElementById('root');
  check('edytor: na miejscu, panel z prawej, przełącznik trybu', A.ip && A.R && !!A.R.querySelector('.w.ip.side') && rt.classList.contains('aoeips') && !!A.R.querySelector('[data-x="mode"]') && !!card._stEd, JSON.stringify({ip: A.ip, ed: !!card._stEd, cls: rt.className}));
  const E = card._stEd; if (E) { E.cfg.tiles.lgt = {t: 'lightgrid', p: {e: ['light.salon', 'light.lampa']}}; (E.cfg[E.dev] = E.cfg[E.dev] || {pos: {}}).pos.lgt = {x: 0, y: 0, w: 12, h: 8}; card._stEdSel('lgt'); card._aoePanel(); await wait(200);
    const b = A.R.querySelector('[data-exic="light.lampa"]'); card._aoeIconPick = (cur, cb) => cb('mdi:star'); if (b) b.click(); await wait(200); const T = card._aTE(card._stEd.cfg.tiles.lgt, card._stEd.dev);
    check('edytor: własna ikona encji (Światła – siatka) bez YAML', !!b && T.p && T.p.exi && T.p.exi['light.lampa'] === 'mdi:star', JSON.stringify(T.p));
    check('edytor: kafelek rysuje własną ikonę', /icon="mdi:star"/.test(card._pStoT('lgt', 'lightgrid', T.p, {}, card._pStoX ? card._pStoX() : {st: card._hass.states}, {})), ''); }
  card._aoeAct('pan'); check('edytor: zwinięty panel = pełna szerokość', !rt.classList.contains('aoeips')); card._aoeAct('pan');
  card._stEdAct && card._stEd && card._stEdAct('cancel'); await wait(300); card._aoeAct('mode'); await wait(800);
  check('edytor: przełączenie na ramkę zapamiętane', win.localStorage.getItem('aone_ed_mode') === 'frame' && card._aoe && card._aoe.ip === false && !rt.classList.contains('aoeips'), JSON.stringify({m: win.localStorage.getItem('aone_ed_mode'), ip: card._aoe && card._aoe.ip}));
  try { card._aoeClose(); } catch (e) { /* ignore */ } win.localStorage.removeItem('aone_ed_mode');
  const E9 = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented|iframe|Failed to load|fetch|NetworkError|ECONNREFUSED/i.test(x)); check('edytor: bez błędów', !E9.length, E9.slice(0, 3).join(' || '));
}
{ __E(); /* 20. schemat opcji kafelkow: kazdy kafelek ze schematu w panelu, zapis, wartosci domyslne, ostrzezenia */
  const win = M.makeWindow(1280, 800); load(win); const I = fakeInt({cfg: JSON.parse(JSON.stringify(M.CFG)), opts: {}, rev: 1}); const card = mk(win, I, true, {type: 'custom:aurora-one-card'}); await wait(400);
  win.localStorage.setItem('aone_ed_mode', 'ip'); card._aoeOpen(); await wait(1500); const A = card._aoe, E = card._stEd, T = new Function(readFileSync(path.join(HERE, '../../src/tiles.js'), 'utf8') + ';return {AO_TS, aoTsFields};')(); const bad = [];
  for (const t of Object.keys(T.AO_TS)) { const id = 'ts_' + t; E.cfg.tiles[id] = {t, p: {}}; (E.cfg[E.dev] = E.cfg[E.dev] || {pos: {}}).pos[id] = {x: 0, y: 40, w: 12, h: 8}; card._stEdSel(id); card._aoePanel(); await wait(30);
    const F = T.aoTsFields(t).filter((f) => f.k && !f.show && !(f.t === 'list' && f.none)), got = [...A.R.querySelectorAll('[data-tsk],[data-tsl],[data-tsi]')].map((x) => x.dataset.tsk || x.dataset.tsl || x.dataset.tsi); const miss = F.filter((f) => got.indexOf(f.k) < 0).map((f) => f.k); if (miss.length) bad.push(t + ': brak pól ' + miss.join(','));
    let rendered = ''; if (['banner', 'clockhouse'].indexOf(t) < 0) try { rendered = card._pStoT(id, t, {}, {}, card._pStoX ? card._pStoX() : {st: card._hass.states, f1: (x) => x}, {}); } catch (e) { bad.push(t + ': kafelek bez opcji – ' + e.message); } }
  check('schemat: wszystkie kafelki ze schematu mają panel', !bad.length, bad.slice(0, 4).join(' | '));
  card._stEdSel('ts_weather'); card._aoePanel(); await wait(30); let x = A.R.querySelector('[data-tsk="hum"]'); x.checked = false; x.dispatchEvent(new win.Event('change')); await wait(30);
  const pw = () => card._aTE(card._stEd.cfg.tiles.ts_weather, card._stEd.dev).p || {}; const v1 = pw().hum; x = A.R.querySelector('[data-tsk="hum"]'); x.checked = true; x.dispatchEvent(new win.Event('change')); await wait(30);
  check('schemat: wyłączenie opcji domyślnie włączonej zapisuje false, włączenie usuwa klucz', v1 === false && !('hum' in pw()), JSON.stringify([v1, pw()]));
  card._stEdSel('ts_gauge'); card._aoePanel(); await wait(30); for (const [k, v] of [['e', 'sensor.nie_ma'], ['min', '50'], ['max', '10']]) { const q = A.R.querySelector(`[data-tsk="${k}"]`); q.value = v; q.dispatchEvent(new win.Event('change')); await wait(20); }
  const W = A.R.querySelector('.aots-w'); check('schemat: ostrzeżenia (nieistniejąca encja, min ≥ max)', W && /nie istnieje/.test(W.textContent) && /Minimum musi/.test(W.textContent), W ? W.textContent : 'brak');
  { const ev = (q, chk) => { q.checked = chk; q.dispatchEvent(new win.Event('change')); }; const pt = (id) => card._aTE(card._stEd.cfg.tiles[id], card._stEd.dev).p || {};
    card._stEdSel('ts_lights'); card._aoePanel(); await wait(30); let q = A.R.querySelectorAll('[data-tsl="e"]'); const v0 = q.length && q[0].dataset.v; if (q.length) ev(q[0], true); await wait(30);
    const a1 = JSON.stringify(pt('ts_lights').e); q = A.R.querySelector(`[data-tsl="e"][data-v="${v0}"]`); if (q) ev(q, false); await wait(30);
    check('schemat: lista encji (zaznacz / odznacz)', q && a1 === JSON.stringify([v0]) && pt('ts_lights').e === undefined, a1 + ' ' + JSON.stringify(pt('ts_lights').e));
    card._stEdSel('ts_media'); card._aoePanel(); await wait(30); ev(A.R.querySelector('[data-tsk="auto"]'), true); await wait(30); q = A.R.querySelector('[data-tsk="idle"]'); if (q) ev(q, true); await wait(30);
    check('schemat: pole zależne i wartość przełącznika (media: idle = pick)', q && pt('ts_media').idle === 'pick' && pt('ts_media').auto === true && !A.R.querySelector('select[data-tsk="e"]'), JSON.stringify(pt('ts_media')));
    const RR = card._roomsL ? card._roomsL() : []; if (RR.length) { card._stEdSel('ts_roomnav'); card._aoePanel(); await wait(30); q = A.R.querySelector(`[data-tsl="hide"][data-v="${RR[0].id}"]`); const was = q && q.checked; if (q) ev(q, false); await wait(30);
      check('schemat: lista odwrócona (pasek pokoi: odznaczony = ukryty)', was && JSON.stringify(pt('ts_roomnav').hide) === JSON.stringify([RR[0].id]), JSON.stringify(pt('ts_roomnav'))); } }
  { const sv = E.vid; E.vid = null; card._stEdSel('__dock'); card._aoePanel(); await wait(30); const bk = A.R.querySelector('#aodkbk'); check('edytor: ustawienia docka mają powrót', !!bk); if (bk) bk.click(); card._aoePanel(); await wait(30); check('edytor: powrót z docka do listy kafelków', !E.sel && !A.R.querySelector('#aodkbk') && !!A.R.querySelector('#stq')); E.vid = sv; }
  { E.cfg.tiles.ts_rsec.p = {r: '@', s: 'panel'}; card._stEdSel('ts_rsec'); card._aoePanel(); await wait(30); check('edytor: wybór panelu w kafelku wiadomości', !!A.R.querySelector('[data-tsk="pr"]')); E.cfg.tiles.ts_rsec.p = {r: '@', s: 'stan'}; card._aoePanel(); await wait(30); check('edytor: wybór panelu tylko w kafelku wiadomości', !A.R.querySelector('[data-tsk="pr"]')); }
  card._stEdSel('ts_camera'); card._aoePanel(); await wait(30); const W2 = A.R.querySelector('.aots-w'); check('schemat: wymagane pole', W2 && /Uzupełnij: Kamera/.test(W2.textContent), W2 ? W2.textContent : 'brak');
  try { card._stEdAct('cancel'); card._aoeClose(); } catch (e) { /* ignore */ } win.localStorage.removeItem('aone_ed_mode');
  const E10 = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented|iframe|Failed to load|fetch|NetworkError|ECONNREFUSED/i.test(x)); check('schemat: bez błędów', !E10.length, E10.slice(0, 3).join(' || '));
}
res.forEach((x) => console.log(x));
console.log(fails ? `BŁĘDY: ${fails}` : 'Wszystko OK');
process.exit(fails ? 1 : 0);

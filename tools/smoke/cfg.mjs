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
  check('widok Ustawienia domu', !!q('.aohs .aohst') && /Salon/.test(q('.aohs').textContent), (q('#vb') || {}).textContent ? q('#vb').textContent.slice(0, 80) : 'pusty');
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
res.forEach((x) => console.log(x));
console.log(fails ? `BŁĘDY: ${fails}` : 'Wszystko OK');
process.exit(fails ? 1 : 0);

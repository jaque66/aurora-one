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
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* atrapa integracji: magazyn + subskrypcje jak w custom_components/aurora_one/config.py */
function fakeInt(initial) {
  const I = {c: initial || null, subs: [], calls: []};
  I.push = () => I.subs.forEach((f) => f(I.c ? JSON.parse(JSON.stringify(I.c)) : null));
  I.conn = {
    subscribeMessage: async (cb, m) => { I.calls.push(m.type + ':' + m.dashboard); if (m.type !== 'aurora_one/config/subscribe') return () => {}; I.subs.push(cb); setTimeout(() => cb(I.c ? JSON.parse(JSON.stringify(I.c)) : null), 5); return () => { I.subs = I.subs.filter((x) => x !== cb); }; },
    subscribeEvents: async () => () => {}, sendMessagePromise: async () => ({}),
  };
  I.callWS = async (m) => { I.calls.push(m.type); if (m.type === 'aurora_one/config/migrate') { if (I.c) return {migrated: false, config: I.c}; I.c = {cfg: m.cfg, opts: m.opts, rev: 1, at: 1, src: 'migration'}; setTimeout(I.push, 5); return {migrated: true, config: I.c}; } return m && m.type === 'frontend/get_system_data' ? {value: null} : []; };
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
res.forEach((x) => console.log(x));
console.log(fails ? `BŁĘDY: ${fails}` : 'Wszystko OK');
process.exit(fails ? 1 : 0);

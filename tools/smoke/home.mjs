/* Aurora One 2.1 – test Ustawien domu w happy-dom (atrapa integracji):
   1. kazda zakladka i kazdy pokoj: brak „Nie ma takiej encji” przy istniejacych encjach, ponowne wpisanie tej samej wartosci w kazde pole nic nie zmienia;
   2. zmiana jednego pola i zapis: w wyslanej konfiguracji zmienia sie tylko to pole;
   3. lista widokow: ukryty widok znika z menu i dockow; 4. mecze: ostatnie znane wyniki, gdy zrodlo nie odpowiada.
   Uruchomienie: cd tools/smoke && node home.mjs   (AO_CFG_FILE=<plik.json>: dodatkowo punkt 1 na wlasnej konfiguracji) */
import {readFileSync, writeFileSync, unlinkSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url)), sm = readFileSync(path.join(HERE, 'smoke.mjs'), 'utf8'), tmp = path.join(HERE, '.home-tmp.mjs');
writeFileSync(tmp, sm.slice(0, sm.indexOf('const TILES = [')) + '\nexport {makeWindow, fakeHass, CFG, BUNDLE, errors};\n');
const M = await import(pathToFileURL(tmp).href); unlinkSync(tmp);
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), cp = (x) => JSON.parse(JSON.stringify(x)), SRC = readFileSync(M.BUNDLE, 'utf8').replace(/import\.meta\.url/g, '"http://localhost/x.js"').replace(/^\s*export\s+/gm, '');
let fails = 0; const check = (n, ok, info) => { if (!ok) fails++; console.log(`${ok ? 'OK  ' : 'BŁĄD'} ${n}${!ok && info ? ' (' + info + ')' : ''}`); };

/* konfiguracja z kazdym rodzajem pola, razem z danymi, ktorych formularz nie pokazuje (trzeci element par, dodatkowe pola) */
const FULL = Object.assign(cp(M.CFG), {warn: 'sensor.temp', alarm: 'alarm_control_panel.alarm', alarmSw: 'switch.gniazdko', door: 'binary_sensor.okno', gas: 'binary_sensor.ruch', floodK: '', deviceLocks: ['switch.gniazdko'], temps: [['Salon', 'sensor.temp']], hums: [['Salon', 'sensor.wilg'], ['Dwór', 'sensor.wilg']], humMin: 35, humMax: 60,
  wash: {status: 'sensor.temp', end: 'sensor.wilg', idle: ['power_off', 'end'], phase: {rinse: 'Płukanie'}}, media: {active: '', radio: 'media_player.glosnik', tvs: [['media_player.tv', 'TV', 'mdi:television']]}, tvHome: [['media_player.tv', 'TV']], radioPlayers: ['media_player.glosnik'], mute: 'switch.gniazdko',
  bats: ['sensor.wilg'], offline: [['light.salon', true], ['switch.gniazdko', false]], tab: {bat: 'sensor.wilg', chg: ''}, calDays: 2, remWarn: 3, f1: {on: false, extra: 1}, sport: {fb: true, nba: false}, guard: [{id: 'a', name: 'A'}], events: [{entity: 'binary_sensor.okno', type: 'x'}]});
FULL.rooms = [{id: 'salon', name: 'Salon', icon: 'mdi:sofa', c: 'peach', t: 'sensor.temp', h: 'sensor.wilg', occ: 'binary_sensor.ruch', climate: 'climate.klima', mp: ['media_player.tv'], dev: [['light.salon', 'Lampa', 'mdi:lamp', {room: 'x'}], ['light.lampa', 'Lampka']], wash: true, custom: {a: 1}}, {id: 'pusty', name: 'Pusty', occ: null}];

async function open(cfg, mod) {
  M.errors.length = 0; const win = M.makeWindow(1280, 800); new win.Function(SRC)();
  const I = {c: {cfg: cp(cfg), opts: {}, rev: 1, at: 1, src: 'editor'}, sent: null, sport: null, subs: []}, h = M.fakeHass('ok');
  h.connection = {subscribeMessage: async (cb, m) => { if (m.type === 'aurora_one/config/subscribe') { I.subs.push(cb); setTimeout(() => cb(cp(I.c)), 5); } return () => {}; }, subscribeEvents: async () => () => {}, sendMessagePromise: async () => ({})};
  h.callWS = async (m) => { if (m.type === 'aurora_one/config/set') { I.sent = cp(m.cfg); I.c = {cfg: cp(m.cfg), opts: I.c.opts, rev: I.c.rev + 1, at: 2, src: 'editor'}; setTimeout(() => I.subs.forEach((f) => f(cp(I.c))), 5); return cp(I.c); }
    if (m.type === 'aurora_one/sport/get' || m.type === 'aurora_one/sport/info') { if (I.sport) return I.sport(m); } if (m.type === 'frontend/get_system_data') return {value: null}; return []; };
  if (mod) mod(h, I, win);
  const card = win.document.createElement('aurora-one-card'); card.setConfig({type: 'custom:aurora-one-card'}); win.document.body.appendChild(card); card.hass = h; await wait(300);
  const go = async () => { card._pOpen('dom'); await wait(120); return card.shadowRoot.querySelector('.aohsv'); };
  return {win, card, I, h, go}; }
const tap = (el, s) => { const b = el.querySelector(s); if (!b) throw new Error('brak ' + s); b.click(); };
const fire = (win, x) => x.dispatchEvent(new win.Event('change', {bubbles: true}));

async function round(cfg, name, mod) {
  const {win, card, go} = await open(cfg, mod), el = await go(), bad = [], st = card._hass.states; let n = 0;
  if (!el) { check(name + ': widok się otwiera', false); return; }
  const orig = JSON.stringify(card._aHs.d);
  const walk = (where) => {
    el.querySelectorAll('.aohsh.bad').forEach((b) => { const r = b.previousElementSibling, i = r && (r.matches('input') ? r : r.querySelector('input')); if (!i || !i.value || st[i.value] || !/^[a-z_]+\.[a-z0-9_]+$/.test(i.value)) bad.push(where + ': fałszywe „Nie ma takiej encji” ' + ((i && i.value) || '')); });
    const cnt = el.querySelectorAll('[data-hf]').length;
    for (let q = 0; q < cnt; q++) { const x = el.querySelectorAll('[data-hf]')[q]; if (!x) { bad.push(where + ': pole zniknęło'); break; } if (x.tagName === 'SELECT' && !x.querySelector('option[selected]')) continue;   /* lista bez zapisanej wartosci: przegladarka nie wysle zmiany bez wyboru */
      if (x.tagName === 'SELECT') x.value = x.querySelector('option[selected]').getAttribute('value');   /* happy-dom zle liczy wartosc listy z atrybutu selected */
      const id = x.dataset.hf + (x.dataset.hi || ''); fire(win, x); n++; if (JSON.stringify(card._aHs.d) !== orig || card._aHs.dirty) { bad.push(where + ': pole ' + id + ' zmienia konfigurację'); card._aHs.d = JSON.parse(orig); card._aHs.dirty = false; card._aHsDraw(); } } };
  for (const t of [...el.querySelectorAll('[data-hs="tab"]')].map((b) => b.dataset.v)) { tap(el, `[data-hs="tab"][data-v="${t}"]`); await wait(5);
    if (t === 'rooms') for (let i = 0; i < card._aHs.d.rooms.length; i++) { tap(el, `[data-hs="room"][data-v="${i}"]`); walk('pokój ' + i); tap(el, '[data-hs="rooms"]'); } else walk(t); }
  check(`${name}: ${n} pól bez zmian po ponownym wpisaniu`, !bad.length && n > 20, bad.slice(0, 6).join(' | ')); await win.happyDOM.close(); }

await round(FULL, 'pełna konfiguracja'); await round({rooms: [{id: 'a', name: 'A'}]}, 'prawie pusta konfiguracja');
if (process.env.AO_CFG_FILE) await round(JSON.parse(readFileSync(process.env.AO_CFG_FILE, 'utf8')), 'własna konfiguracja', (h) => { readFileSync(process.env.AO_CFG_FILE, 'utf8').replace(/"([a-z_]+\.[a-z0-9_]+)"/g, (a, e) => { if (!h.states[e]) h.states[e] = {entity_id: e, state: 'on', attributes: {friendly_name: e}, last_changed: '2026-01-01T00:00:00Z', last_updated: '2026-01-01T00:00:00Z', context: {id: 'x'}}; return a; }); });

{ /* 2. zmiany i zapis */
  const {win, card, I, go} = await open(FULL), el = await go(), exp = cp(FULL), set = (s, v) => { const x = el.querySelector(s); if (!x) throw new Error('brak ' + s); if (x.type === 'checkbox') x.checked = v; else x.value = v; fire(win, x); };
  tap(el, '[data-hs="tab"][data-v="air"]'); set('[data-hf="humMin"]', '40'); exp.humMin = 40; set('[data-hf="humMax"]', ''); delete exp.humMax; set('[data-hf="temps"][data-hj2="0"]', 'Pokój'); exp.temps[0][0] = 'Pokój';
  check('puste pole liczbowe pokazuje wartość domyślną', el.querySelector('[data-hf="humMax"]').placeholder === '60');
  tap(el, '[data-hs="tab"][data-v="dev"]'); set('[data-hf="offline"][data-hi="1"][data-hj2="1"]', true); exp.offline[1][1] = true; set('[data-hf="bats"][data-hk="el-add"]', 'sensor.temp'); exp.bats.push('sensor.temp');
  tap(el, '[data-hs="tab"][data-v="views"]'); set('[data-hf="nba"]', true); exp.sport.nba = true; set('[data-hf="historia"]', false); set('[data-hf="kalendarz"]', false); exp.hideViews = ['historia', 'kalendarz'];
  tap(el, '[data-hs="save"]'); await wait(150); const srt = (o) => Array.isArray(o) ? o.map(srt) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, srt(o[k])])) : o;
  check('zapis zmienia tylko edytowane pola', JSON.stringify(srt(I.sent)) === JSON.stringify(srt(exp)), JSON.stringify(I.sent));
  /* 3. ukryte widoki */
  card._pCloseV(); await wait(500); const all = card._aAllViews().map((x) => x[0]); check('ukryte widoki znikają z menu nagłówka', all.indexOf('historia') < 0 && all.indexOf('kalendarz') < 0 && all.indexOf('nba') >= 0 && all.indexOf('pogoda') >= 0, all.join(','));
  check('ukryte widoki znikają z docków', [true, false].every((ph) => card._pStoNavDef(ph).every((x) => x !== 'events' && x !== 'historia')) && card._pDockIds().indexOf('kalendarz') < 0, card._pStoNavDef(false).join(','));
  card._tb = false; card._pMenu(true); card._tb = true; const mn = card.shadowRoot.getElementById('rmn').innerHTML; check('ukryte widoki znikają z menu Więcej (Pulse)', !/data-go="historia"/.test(mn) && /data-go="serwer"/.test(mn));
  { let n = 0; const p0 = card._pclick; card._pclick = (e) => { n++; return p0.call(card, e); }; const b = card.shadowRoot.querySelector('#bento [data-a], #dock [data-a], #bnav [data-a]'); if (b) b.dispatchEvent(new win.Event('click', {bubbles: true})); delete card._pclick; check('po zapisie konfiguracji dotknięcie liczy się raz', n === 1, String(n)); }
  card._pGo('kalendarz'); await wait(80); check('kafelek nadal otwiera ukryty widok', card._vw && card._vw.k === 'kalendarz');
  const cl = card._aRsInfo(card._roomsL().find((r) => r.id === 'salon')); check('termostat pokoju z formularza widoczny na kafelku pokoju', JSON.stringify(cl).indexOf('climate.klima') >= 0);
  const E = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('bez błędów w konsoli', !E.length, E.slice(0, 3).join(' || ')); await win.happyDOM.close(); }

{ /* 4. mecze: zrodlo nie odpowiada */
  const T = (n, ago) => ({n, f: n, ab: '', logo: '', s: ago ? '1' : null, w: false, rec: ''}), mt = (lg, i, dt, st) => ({id: lg + ':' + i, lg, t: new Date(Date.now() + dt).toISOString(), st, done: st === 'post', clock: '', det: '', name: '', h: T('Dom' + i, st === 'post'), a: T('Gość' + i, st === 'post'), note: '', venue: ''});
  let mode = 'ok'; const D = {matches: [mt('eng.1', 1, 86400000, 'pre'), mt('uefa.champions', 2, 90000000, 'pre')], tables: {}, errors: {}, quota: null}, sp = (h, I) => { I.sport = (m) => { if (mode === 'old') return Promise.reject(Object.assign(new Error('x'), {code: 'unknown_command'})); if (/info/.test(m.type)) return Promise.resolve({key: false, quota: null}); if (mode === 'err') return Promise.reject(new Error('timeout')); const r = cp(D); if (mode === 'part') { r.matches = r.matches.filter((x) => x.lg !== 'eng.1'); r.errors = {'eng.1': 'fetch'}; } return Promise.resolve(r); }; };
  let o = await open(FULL, sp); const txt = async () => { o.card._pOpen('pilka'); await wait(150); return o.card.shadowRoot.getElementById('vb').textContent; };
  check('mecze: lista', /Dom1/.test(await txt())); const c1 = o.win.localStorage.getItem('aone_spc_pilka'); check('mecze: zapamiętane na urządzeniu', !!c1);
  mode = 'part'; o.card._spLoad('pilka', true); await wait(80); check('mecze: liga z błędem zachowuje ostatnie wyniki', /Dom1/.test(await txt())); await o.win.happyDOM.close();
  mode = 'err'; o = await open(FULL, (h, I, win) => { sp(h, I); const c = JSON.parse(c1); c.at -= 3600000; win.localStorage.setItem('aone_spc_pilka', JSON.stringify(c)); }); let t = await txt(); check('mecze: źródło nie odpowiada – ostatnie wyniki z godziną', /Dom1/.test(t) && /dane z \d\d:\d\d|dane z .+, \d\d:\d\d/.test(t), t.slice(0, 200)); await o.win.happyDOM.close();
  mode = 'old'; o = await open(FULL, sp); t = await txt(); check('mecze: komunikat o ponownym uruchomieniu po aktualizacji', /ponownego uruchomienia/.test(t), t.slice(0, 200)); o.card._aHlLoad(true); await wait(80); check('zdrowie: „Dokończ aktualizację Aurora One”', o.card._aHlItems0().some((x) => x.k === 'rst')); await o.win.happyDOM.close(); }
{ /* 5. Na teraz: pory dnia, nikogo w domu, sprawy biezace, spokojne zmiany, przypinanie, wylacznik */
  const {win, card, h} = await open(FULL), at = (hh, day) => { card._aNowD = () => new Date(2026, 0, day || 7, hh, 0); card._nowC = {}; }, pk = (p, P) => card._aNowPick('x', p || {}, P || {sk: '<div class="so-k">s</div>'}), S = (e, s) => { const q = Object.assign({}, card._hass.states); q[e] = Object.assign({}, q[e], {state: s}); card._hass = Object.assign({}, card._hass, {states: q}); card._aMzM = null; };
  card._issues = () => []; S('media_player.glosnik', 'idle');
  at(7); let r = pk(); check('na teraz: poranek w dzień szkolny', r.m === 'morning' && r.L.join() === 'weather,school,cal', r.m + ' ' + r.L); at(7, 10); r = pk(); check('na teraz: poranek w sobotę bez szkoły', r.L.indexOf('school') < 0 && r.L.length === 3, r.L.join());
  at(19); r = pk(); check('na teraz: wieczór', r.m === 'evening' && r.L.slice(0, 2).join() === 'lights,media', r.L.join()); at(23); check('na teraz: noc', pk().m === 'night'); at(3); check('na teraz: noc po północy', pk().m === 'night'); at(8); check('na teraz: własna godzina', pk({hd: '7'}).m === 'day');
  at(12); r = pk(); const l0 = r.L.join(); S('media_player.glosnik', 'playing'); r = pk(); check('na teraz: ta sama pora – bez skakania', r.L.join() === l0); card._nowC.x.t -= 400000; r = pk(); check('na teraz: muzyka gra – Media na początku', r.L[0] === 'media' && r.chg, r.L.join());
  card._nowC.x.t -= 400000; card._nowTch = Date.now(); S('media_player.glosnik', 'idle'); check('na teraz: bez zmian tuż po dotknięciu', pk().L[0] === 'media'); card._issues = () => [{cat: 'ALARM', sev: 2, text: 'x'}]; check('na teraz: alarm od razu', pk().al === true && pk().L[0] === 'media'); card._issues = () => []; card._nowTch = 0;
  at(12); S('person.ja', 'not_home'); r = pk(); check('na teraz: nikogo w domu', r.m === 'away' && r.L[0] === 'alarm', r.m + ' ' + r.L); check('na teraz: bez osobnego zestawu', pk({away: false}).m === 'day'); S('person.ja', 'unavailable'); at(12); check('na teraz: niedostępna osoba to nie „nikogo”', pk().m === 'day'); S('person.ja', 'home');
  at(19); check('na teraz: ukryty rodzaj', pk({hide: ['lights']}).L.indexOf('lights') < 0); at(19); check('na teraz: wyłączony w kafelku', pk({auto: false}).off && pk({auto: false}).L[0] === 'weather');
  card._lyOv = {v: 2, studio: {tiles: {n1: {t: 'now', p: {}}}, tablet: {cols: 48, rows: 32, pos: {n1: {x: 0, y: 0, w: 40, h: 12}}}}}; card._tb = true; if (card._pg) card._pg.bento = null; card._pRender(); await wait(60);
  const q = () => card.shadowRoot.querySelector('.st[data-tid="n1"]'), pin = () => q() && q().querySelector('[data-a="nowpin"]'); check('na teraz: kafelek narysowany z kafelkami w środku', q() && q().querySelectorAll('.nwg > .st').length === 3, q() && q().innerHTML.slice(0, 200)); if (pin()) pin().click(); await wait(60); check('na teraz: przypięcie zapamiętane', /pin/.test(win.localStorage.getItem('aone_now') || '') && /Przypięte/.test(q().textContent)); at(7); card._pg.bento = null; card._pRender(); check('na teraz: przypięty zestaw nie zmienia się', /Przypięte/.test(q().textContent)); if (pin()) pin().click(); await wait(60); check('na teraz: odpięcie', !/pin/.test(win.localStorage.getItem('aone_now') || ''));
  check('na teraz: przełącznik w Ustawieniach', /data-a="nowoff"/.test(card._vw_ustawienia ? card._vw_ustawienia('') : '')); card._aNowAct('nowoff'); check('na teraz: wyłączony na urządzeniu', /Stały zestaw/.test(q().textContent)); card._aNowAct('nowoff'); check('na teraz: włączony ponownie', !/Stały zestaw/.test(q().textContent)); void h;
  const E = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('na teraz: bez błędów w konsoli', !E.length, E.slice(0, 3).join(' || ')); await win.happyDOM.close(); }
{ /* 6. Dlaczego?: przyczyna ostatniej zmiany z dziennika HA */
  const now = Date.now() / 1000, W = (ago, state, o) => Object.assign({entity_id: 'light.lampa', state, when: now - ago}, o || {}); let rows = [], n = 0, bad = false;
  const {win, card, h} = await open(FULL, (hh) => { const b = hh.callWS; hh.callWS = (m) => { if (m.type === 'logbook/get_events' && (m.entity_ids || []).join() === 'light.lampa') { n++; return bad ? Promise.reject(new Error('unknown_command')) : Promise.resolve(JSON.parse(JSON.stringify(rows))); } return b(m); }; });
  h.states['light.lampa'] = {entity_id: 'light.lampa', state: 'on', attributes: {friendly_name: 'Lampa', supported_color_modes: ['brightness'], brightness: 120}, last_changed: new Date(Date.now() - 900000).toISOString(), last_updated: new Date(Date.now() - 900000).toISOString()};
  h.states['person.ja'] = Object.assign({}, h.states['person.ja'], {attributes: {friendly_name: 'Ala', user_id: 'u1'}}); h.states['binary_sensor.ruch'] = {entity_id: 'binary_sensor.ruch', state: 'on', attributes: {friendly_name: 'Ruch <b>korytarz'}, last_changed: '', last_updated: ''}; card._hass = h;
  const show = async (L) => { rows = L; card._whyC = {}; card._aLpOpen('light.lampa'); await wait(60); const x = card.shadowRoot.querySelector('.aolp [data-why]'); return x ? x.textContent : null; };
  let t = await show([W(9000, 'off', {context_user_id: 'u1', context_event_type: 'call_service', context_domain: 'light', context_service: 'turn_off'}), W(900, 'on', {context_event_type: 'automation_triggered', context_domain: 'automation', context_name: 'Światło w nocy', context_source: 'state of binary_sensor.ruch', context_entity_id: 'automation.x'})]);
  check('dlaczego: automatyzacja z wyzwalaczem', /Automatyzacja Światło w nocy.*Ruch <b>korytarz/.test(t), t); check('dlaczego: wcześniejsza zmiana – osoba', /Wcześniejsze zmiany.*Ala.*Wyłączone/.test(t), t); check('dlaczego: jedno zapytanie', n === 1, String(n));
  t = await show([W(900, 'on')]); check('dlaczego: samo urządzenie', /Samo urządzenie/.test(t), t); t = await show([W(950, 'unavailable'), W(900, 'on')]); check('dlaczego: powrót połączenia', /Powrót połączenia/.test(t) && !/Wcześniejsze/.test(t), t);
  t = await show([W(900, 'on', {context_user_id: 'obcy'})]); check('dlaczego: nieznany użytkownik bez identyfikatora', /Zalogowany użytkownik/.test(t) && !/obcy/.test(t), t); t = await show([]); check('dlaczego: brak zmian', /Brak zmian/.test(t), t);
  bad = true; t = await show([]); check('dlaczego: bez dziennika sekcja pusta', t === '', t); bad = false; card._aLpClose(); card._whyC = {}; rows = [W(900, 'on')]; card._pMI('light.lampa'); await wait(60); check('dlaczego: w panelu światła', /Samo urządzenie/.test(card.shadowRoot.getElementById('sh').textContent));
  check('dlaczego: nie dla czujników', card._aWhyH('binary_sensor.ruch') === ''); const E = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('dlaczego: bez błędów w konsoli', !E.length, E.slice(0, 3).join(' || ')); await win.happyDOM.close(); }
{ /* 7. wlasne menu Swiatla z docka */
  const {win, card} = await open(FULL); card._pRender(); await wait(40); const sh = () => { card._shF = ''; card._pSheet('lights'); return [...card.shadowRoot.querySelectorAll('#sh .lts [data-e]')].map((x) => x.dataset.e); }, auto = sh();
  check('menu świateł: automatyczne z pokoi', auto.length > 1, auto.join()); check('menu świateł: przycisk edycji u administratora', !!card.shadowRoot.querySelector('#sh [data-a="lmed"]') === !!card._hass.user.is_admin);
  card.shadowRoot.querySelector('#sh [data-a="lmed"]').dispatchEvent(new win.Event('click', {bubbles: true})); await wait(120); const H = card._aHs; check('menu świateł: „Edytuj menu” otwiera zakładkę', card._vw && card._vw.k === 'dom' && H.tab === 'lmenu' && !!H.el.querySelector('[data-hs="lmown"]'));
  const rooms = JSON.stringify(H.d.rooms); card._aHsAct('lmown', {}); check('menu świateł: własne zaczyna od obecnej listy', H.d.lightMenu.map((x) => x[0]).join() === auto.join()); card._aHsAct('mv', {p: 'lightMenu', i: '0', d: '1'}); card._aHsAct('del', {p: 'lightMenu', i: String(H.d.lightMenu.length - 1)});
  const f = H.el.querySelector('[data-hf="lightMenu"][data-hi="0"][data-hj2="1"]'); f.value = 'Moja <i>lampa'; card._aHsField(f); const want = H.d.lightMenu.map((x) => x[0]); check('menu świateł: pokoje bez zmian', JSON.stringify(H.d.rooms) === rooms); card._aHsAct('save', {}); await wait(150);
  check('menu świateł: kolejność i wybór po zapisie', sh().join() === want.join() && want[0] === (auto.length > 2 ? auto[1] : want[0]), sh().join()); check('menu świateł: własna nazwa', /Moja <i>lampa/.test(card.shadowRoot.getElementById('sh').textContent)); check('menu świateł: kafelek Światła nadal z pokoi', card._pLP.length === auto.length);
  card._pOv(null); card._pCloseV(); await wait(500); check('menu świateł: własne także po zamknięciu ustawień', sh().join() === want.join(), sh().join()); card._pOv(null); card._pOpen('dom'); await wait(120);
  card._aHsAct('lmauto', {}); card._aHsAct('lmauto', {}); card._aHsAct('save', {}); await wait(150); check('menu świateł: powrót do automatycznego', sh().join() === auto.join(), sh().join()); const E = M.errors.filter((x) => !/getContext|ResizeObserver|not implemented/i.test(x)); check('menu świateł: bez błędów w konsoli', !E.length, E.slice(0, 3).join(' || ')); await win.happyDOM.close(); }
console.log(fails ? `BŁĘDY: ${fails}` : 'Wszystko OK'); process.exit(fails ? 1 : 0);

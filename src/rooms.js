/* ===== Aurora One 2.0 (etap 3): pokoje z obszarow Home Assistanta =====
   Pokoj z polem `area` dobiera na biezaco z obszaru: czujniki (temperatura, wilgotnosc, natezenie swiatla, ruch, drzwi/okno, zalanie),
   termostat, urzadzenia (swiatla, gniazdka, wentylatory, rolety) i odtwarzacze. Pola ustawione recznie maja pierwszenstwo
   (puste = z obszaru); `dev` / `mp` ustawione recznie zastepuja liste z obszaru. Przeliczenie tylko po zmianie rejestrow HA. */
const AO_AR = {k: null, idx: null, fl: null, pk: null, pd: null};
const AO_PRIM = /^(fan|media_player|assist_satellite|vacuum|climate|humidifier|cover|lock|camera|alarm_control_panel|siren|water_heater|lawn_mower)$/;
function aoSetSw(H, eid) {   /* przelacznik (lub lampka-wskaznik) bedacy ustawieniem urzadzenia, ktorego glowna funkcja jest inna */
  const ER = H.entities || {}; if (AO_AR.pk !== ER) { AO_AR.pk = ER; const pd = new Set(); Object.keys(ER).forEach((x) => { const e = ER[x]; if (e && e.device_id && !e.entity_category && AO_PRIM.test(x.split('.')[0])) pd.add(e.device_id); }); AO_AR.pd = pd; }
  const e = ER[eid], d = eid.split('.')[0]; if (!e || !e.device_id || !AO_AR.pd.has(e.device_id)) return false; return d === 'switch' || (d === 'light' && /indicator|wska[zź]n|display|wy[sś]wietl|backlight|pod[sś]wietl/i.test(eid + ' ' + ((H.states[eid] || {}).attributes || {}).friendly_name)); }
function aoAreaIdx(H) {   /* encje wg obszaru (z urzadzenia, gdy encja nie ma wlasnego) - raz na zmiane rejestrow */
  const ER = H.entities || {}, D = H.devices || {}, A = H.areas || {}, st = H.states || {}, idx = {};
  Object.keys(A).forEach((a) => { idx[a] = []; });
  Object.keys(ER).forEach((eid) => { const e = ER[eid], s = st[eid]; if (!s || e.hidden || e.disabled_by) return; if (e.entity_category) return; const ar = e.area_id || (e.device_id && D[e.device_id] && D[e.device_id].area_id) || null; if (!ar || !idx[ar]) return;
    idx[ar].push({id: eid, domain: eid.split('.')[0], dc: (s.attributes && s.attributes.device_class) || '', name: String((s.attributes && s.attributes.friendly_name) || eid)}); });
  return idx; }
function aoRoomLive(r, H, idx) {   /* pokoj z obszaru: puste pola uzupelnione encjami obszaru */
  const E = (r && r.area && idx[r.area]) || null; if (!E) return r; const o = Object.assign({}, r), pick = (f) => (E.find(f) || {}).id || '', A = (H.areas || {})[r.area] || {};
  const F = {t: (e) => e.domain === 'sensor' && e.dc === 'temperature', h: (e) => e.domain === 'sensor' && e.dc === 'humidity', lux: (e) => e.domain === 'sensor' && e.dc === 'illuminance', occ: (e) => e.domain === 'binary_sensor' && /motion|occupancy|presence/.test(e.dc),
    door: (e) => e.domain === 'binary_sensor' && /door|window|opening|garage_door/.test(e.dc), leak: (e) => e.domain === 'binary_sensor' && e.dc === 'moisture', climate: (e) => e.domain === 'climate'};
  Object.keys(F).forEach((k) => { if (!o[k]) { const v = pick(F[k]); if (v) o[k] = v; } });
  if (!o.name) o.name = A.name || r.id; if (!o.icon) o.icon = A.icon || ((typeof AW_ICONS !== 'undefined' && AW_ICONS.find((x) => x[0].test(o.name))) || [0, 'mdi:home-outline'])[1];
  if (!Array.isArray(r.dev) || !r.dev.length) { const ord = ['light', 'switch', 'fan', 'cover'], seen = new Set(); o.dev = E.filter((e) => ord.indexOf(e.domain) >= 0 && !aoSetSw(H, e.id) && !(typeof AW_JUNK !== 'undefined' && AW_JUNK.test(e.id + ' ' + e.name))).sort((x, y) => ord.indexOf(x.domain) - ord.indexOf(y.domain))
    .map((e) => [e.id, typeof awShort === 'function' ? awShort(e.name, o.name) : e.name, (typeof AW_DEVIC !== 'undefined' && AW_DEVIC[e.domain]) || 'mdi:power']).filter((d) => { const kk = d[1].toLowerCase().replace(/\W+/g, ''); if (seen.has(kk)) return false; seen.add(kk); return true; }).slice(0, 24); }
  if (!Array.isArray(r.mp) || !r.mp.length) { o.mp = E.filter((e) => e.domain === 'media_player' && !(typeof AW_JUNK !== 'undefined' && AW_JUNK.test(e.id))).map((e) => e.id).slice(0, 12); }
  if (A.floor_id) o.floor = A.floor_id; return o; }
function aoPcLive(H) {   /* PC.rooms = pokoje z ustawien + to, co wynika z obszarow; true = cos sie zmienilo */
  if (!H || !PC || !Array.isArray(PC._rr) || !PC._rr.some((r) => r && r.area)) return false; const k = [H.entities, H.devices, H.areas, PC._rr];
  if (AO_AR.k && AO_AR.k.every((x, i) => x === k[i])) return false; AO_AR.k = k; const idx = aoAreaIdx(H), L = PC._rr.map((r) => aoRoomLive(r, H, idx)), js = JSON.stringify(L);
  if (js === JSON.stringify(PC.rooms)) return false; PC.rooms = L; return true; }
function aoPcRaw() { if (PC && !Array.isArray(PC._rr)) { try { Object.defineProperty(PC, '_rr', {value: (PC.rooms || []).slice(), enumerable: false, writable: true, configurable: true}); } catch (e) { /* ignore */ } } AO_AR.k = null; }   /* pokoje z ustawien (przed uzupelnieniem z obszarow) */

/* szybki start: pokoje ze wszystkich obszarow z urzadzeniami (zapisane tylko jako odwolania do obszarow - reszta na zywo) + wspolne encje domu */
function aoQuickCfg(card) {
  const H = card._hass, FL = H.floors || {}, A = H.areas || {}, idx = aoAreaIdx(H), lvl = (a) => { const f = a.floor_id && FL[a.floor_id]; return f && typeof f.level === 'number' ? f.level : 99; };
  const ids = Object.values(A).filter((a) => !(typeof AW_OUT !== 'undefined' && AW_OUT.test(a.name)) && (idx[a.area_id] || []).some((e) => /^(light|switch|sensor|binary_sensor|climate|media_player|cover|fan)$/.test(e.domain)))
    .sort((a, b) => lvl(a) - lvl(b) || String(a.name).localeCompare(String(b.name), 'pl')).map((a) => a.area_id);
  const pr = card._awPropose(ids), cfg = pr.cfg, used = new Set(); const byArea = {}; cfg.rooms.forEach((r) => { byArea[r.area] = r; });
  cfg.rooms = ids.map((aid, i) => { const r = byArea[aid]; if (!r) return null; used.add(r.id); return {id: r.id, area: aid, name: r.name, icon: r.icon, c: r.c || (typeof AW_PAL !== 'undefined' ? AW_PAL[i % AW_PAL.length] : 'lav')}; }).filter(Boolean);
  const full = card._awDerive(Object.assign({}, cfg, {rooms: cfg.rooms.map((r) => aoRoomLive(r, H, idx))})); full.rooms = cfg.rooms; return full; }

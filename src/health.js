/* ===== Aurora One 2.0 (etap 5): zdrowie systemu =====
   Jedno miejsce z informacja, co w Home Assistancie wymaga uwagi: kopie zapasowe, naprawy HA, integracje z bledem, aktualizacje,
   miejsce na dysku, slabe baterie i urzadzenia offline dluzej niz X godzin. Dane z WebSocket (tylko administrator, co 15 min)
   i ze stanow encji. Sprawy trafiaja do powiadomien (kategoria SYSTEM, dzwonek w naglowku i licznik na ekranie glownym),
   a w widoku Porzadki do zakladki Przeglad z akcjami. */
const AO_HL_FAIL = ['setup_error', 'setup_retry', 'migration_error', 'failed_unload'];
function aoHlAgo(t) {   /* "3 godz. temu", "5 dni temu" */
  const m = Math.max(0, Math.round((Date.now() - t) / 60000)); if (m < 1) return 'przed chwilą'; if (m < 60) return m + ' min temu'; const h = Math.round(m / 60); if (h < 48) return h + ' godz. temu'; const d = Math.round(h / 24); return d + (d === 1 ? ' dzień' : ' dni') + ' temu'; }
function aoHlPl(n, a, b, c) { return n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c; }

Object.assign(AuroraOneCard.prototype, {
  _aHlOk() { return !!(this._hass && (this._hass.user || {}).is_admin); },
  _aHlLoad(force) {   /* dane z WebSocket: kopie, naprawy, integracje, dysk (Supervisor); bledy = brak danych w danej kategorii */
    if (!this._aHlOk()) return; const H = this._aHlA = this._aHlA || {t: 0}; if (H.busy || (!force && Date.now() - H.t < (H.OLD || H.UP === 'rst' ? 2 : 15) * 60000)) return; H.busy = 1;
    const ws = (m) => this._hass.callWS(m).then((r) => r, () => null);
    Promise.all([ws({type: 'backup/info'}), ws({type: 'repairs/list_issues'}), ws({type: 'config_entries/get'}), ws({type: 'supervisor/api', endpoint: '/host/info', method: 'get'}), this._hass.callWS({type: 'aurora_one/sport/info'}).then(() => false, (e) => !!e && e.code === 'unknown_command'), this._aHlUpd()]).then(async (Q) => { let [B, R, CE, HI, OLD, UP] = Q;   /* OLD: pliki karty nowsze niz uruchomiona integracja */
      B = B && typeof B === 'object' && ('backups' in B || 'last_completed_automatic_backup' in B) ? B : null; CE = Array.isArray(CE) ? CE : null; HI = HI && HI.disk_total ? HI : null;   /* nietypowa odpowiedz = brak danych */
      const I = !Array.isArray(R && R.issues) ? null : R.issues.filter((x) => !x.ignored && !x.dismissed_version), dm = [...new Set((I || []).map((x) => x.domain))];
      if (dm.length && this._hass.loadBackendTranslation) { try { await this._hass.loadBackendTranslation('issues', dm); } catch (e) { /* ignore */ } }
      Object.assign(H, {B, I, CE, HI, OLD, UP, t: Date.now(), busy: 0}); this._aHlRe();
    }).catch(() => { H.busy = 0; H.t = Date.now(); }); },
  _aHlVf() { const F = this._aVf !== undefined ? this._aVf : AO_VF; return F ? fetch(F.u + '?_=' + Date.now(), {cache: 'no-store'}).then((r) => r.json()).then((j) => ({j, v: F.v})) : Promise.resolve(null); },
  _aHlUpd() {   /* stan aktualizacji: 'rst' = kod integracji inny niz wczytany w HA, 'ref' = na stronie dziala starsza karta, 'ok', null = nie wiadomo */
    return Promise.all([this._aHlVf().catch(() => null), this._hass.callWS({type: 'aurora_one/backend'}).then((r) => (r && r.hash) || null, (e) => (e && e.code === 'unknown_command' ? 'old' : null))]).then(([F, h]) => {
      if (!F || !F.j) return null; if (F.j.b && h && h !== F.j.b) return 'rst'; if (F.j.v && F.j.v !== F.v) return 'ref'; return F.j.b && h ? 'ok' : null; }); },
  _aHlRe() { this._aHlM = null; this._aMzM = null; this._sig = ''; if (this._aCln && this._aCln.tab === 'hl') this._aClnDraw(); if (this._hass) this.hass = this._hass; },
  _aHlRepT(x) {   /* tytul naprawy HA (tlumaczenie integracji, gdy jest) */
    let t = ''; try { t = this._hass.localize(`component.${x.issue_domain || x.domain}.issues.${x.translation_key}.title`, x.translation_placeholders || {}); } catch (e) { t = ''; }
    if (t && /^component\./.test(t)) t = '';   /* brak tlumaczenia: klucz zamiast tekstu */
    return t || (x.domain + ': ' + String(x.translation_key || x.issue_id || '').replace(/_/g, ' ')); },
  _aHlItems() {   /* przeliczenie najwyzej co 30 s (przeglad wszystkich encji) albo po nowych danych z WebSocket */
    const M = this._aHlM, ht = (this._aHlA || {}).t || 0; if (M && M.ht === ht && Date.now() - M.t < 30000) return M.v.map((x) => Object.assign({}, x)); const v = this._aHlItems0(); this._aHlM = {v, t: Date.now(), ht}; return v.map((x) => Object.assign({}, x)); },
  _aHlItems0() {   /* kategorie: {k, ic, t, sub, sev (-1 = brak danych, 0 = ok / informacja, 1 = uwaga, 2 = wazne), L: [[nazwa, opis, adres]], go, act} */
    const H = this._aHlA || {}, st = this._aStReal || this._hass.states,   /* stany bez sledzenia (przeglad wszystkich encji nie moze wymuszac przerysowan ekranu glownego) */ ER = this._hass.entities || {}, DV = this._hass.devices || {}, IG = new Set(PC.ignore || []), out = [], now = Date.now();
    if (H.UP === 'ref') out.push({k: 'ref', ic: 'mdi:refresh', t: 'Nowa wersja Aurora One', sub: 'wystarczy odświeżyć stronę – bez restartu Home Assistanta', sev: 1, L: [], go: '', act: ['Odśwież', 'ref']});
    else if (H.UP === 'ok') out.push({k: 'ref', ic: 'mdi:check-decagram-outline', t: 'Aurora One ' + PVER, sub: 'aktualna – restart nie jest potrzebny', sev: 0, L: [], go: ''});
    if (H.UP === 'rst' && !H.OLD) out.push({k: 'rst', ic: 'mdi:restart-alert', t: 'Dokończ aktualizację Aurora One', sub: 'uruchom ponownie Home Assistanta – ta wersja zmienia też część działającą w HA', sev: 1, L: [], go: '/config/system'});
    if (H.OLD) out.push({k: 'rst', ic: 'mdi:restart-alert', t: 'Dokończ aktualizację Aurora One', sub: 'uruchom ponownie Home Assistanta – do tego czasu nie działają mecze i własne tła', sev: 1, L: [], go: '/config/system'});
    { const B = H.B; if (!B) out.push({k: 'bak', ic: 'mdi:backup-restore', t: 'Kopia zapasowa', sub: H.t ? 'brak danych' : 'sprawdzam…', sev: -1, L: [], go: '/config/backup'});
      else { const ds = (Array.isArray(B.backups) ? B.backups : []).map((x) => Date.parse(x.date)).filter((x) => !isNaN(x)), last = Math.max(Date.parse(B.last_completed_automatic_backup || '') || 0, ds.length ? Math.max(...ds) : 0), att = Date.parse(B.last_attempted_automatic_backup || '') || 0, fail = att && att > last + 3600000, d = last ? (now - last) / 86400000 : 999;
        out.push({k: 'bak', ic: 'mdi:backup-restore', t: !last ? 'Brak kopii zapasowej' : d > 3 ? 'Kopia zapasowa nieaktualna' : 'Kopia zapasowa', sub: (last ? 'ostatnia ' + aoHlAgo(last) : 'żadna kopia nie powstała') + (fail ? ' · nieudana próba ' + aoHlAgo(att) : ''), sev: !last || d > 14 ? 2 : d > 3 || fail ? 1 : 0, L: [], go: '/config/backup', act: B.state === 'idle' || !B.state ? ['Kopia teraz', 'bak'] : null}); } }
    { const I = H.I; out.push({k: 'rep', ic: 'mdi:wrench-outline', t: I && I.length ? 'Naprawy Home Assistanta' : 'Naprawy', sub: !I ? (H.t ? 'brak danych' : 'sprawdzam…') : I.length ? I.length + ' ' + aoHlPl(I.length, 'sprawa', 'sprawy', 'spraw') : 'nic do naprawy', sev: !I ? -1 : I.some((x) => x.severity === 'error' || x.severity === 'critical') ? 2 : I.length ? 1 : 0, L: (I || []).map((x) => [this._aHlRepT(x), x.domain + (x.breaks_in_ha_version ? ' · przestanie działać w ' + x.breaks_in_ha_version : ''), '/config/repairs']), go: '/config/repairs'}); }
    { const F = (Array.isArray(H.CE) ? H.CE : []).filter((x) => AO_HL_FAIL.indexOf(x.state) >= 0 && !x.disabled_by); out.push({k: 'int', ic: 'mdi:puzzle-remove-outline', t: F.length ? 'Integracje z błędem' : 'Integracje', sub: !H.CE ? (H.t ? 'brak danych' : 'sprawdzam…') : F.length ? F.length + ' ' + aoHlPl(F.length, 'integracja nie działa', 'integracje nie działają', 'integracji nie działa') : 'wszystkie działają', sev: !H.CE ? -1 : F.length ? 1 : 0, L: F.map((x) => [x.title || x.domain, x.domain + ' · ' + (x.state === 'setup_retry' ? 'ponawia uruchomienie' : x.state === 'migration_error' ? 'błąd migracji' : 'błąd uruchomienia') + (x.reason ? ' · ' + x.reason : ''), '/config/integrations/integration/' + x.domain]), go: '/config/integrations'}); }
    { const U = Object.keys(st).filter((e) => e.startsWith('update.') && st[e].state === 'on' && !IG.has(e)).map((e) => st[e]); out.push({k: 'upd', ic: 'mdi:package-up', t: U.length ? 'Aktualizacje' : 'Aktualizacje', sub: U.length ? U.length + ' ' + aoHlPl(U.length, 'aktualizacja czeka', 'aktualizacje czekają', 'aktualizacji czeka') : 'wszystko aktualne', sev: 0, n: U.length, L: U.map((o) => [(o.attributes || {}).title || (o.attributes || {}).friendly_name || o.entity_id, ((o.attributes || {}).installed_version || '?') + ' → ' + ((o.attributes || {}).latest_version || '?'), '/config/updates']), go: '/config/updates'}); }
    { const X = H.HI; if (X && X.disk_total) { const fr = +X.disk_free || 0, tot = +X.disk_total || 0; out.push({k: 'disk', ic: 'mdi:harddisk', t: fr < 3 || fr / tot < 0.08 ? 'Mało miejsca na dysku' : 'Miejsce na dysku', sub: 'wolne ' + fr.toFixed(1) + ' z ' + tot.toFixed(0) + ' GB', sev: fr < 1 ? 2 : fr < 3 || fr / tot < 0.08 ? 1 : 0, L: [], go: '/config/storage'}); } }
    { const lo = PC.batLow || 20, cfg = new Set(PC.bats || []), L = [];   /* baterie z konfiguracji sa juz w powiadomieniach (BATERIE) */
      Object.keys(st).forEach((e) => { if (IG.has(e) || cfg.has(e) || (ER[e] && ER[e].hidden)) return; const o = st[e], a = o.attributes || {}; if (a.device_class !== 'battery') return;
        if (e.startsWith('sensor.')) { const v = parseFloat(o.state); if (!isNaN(v) && v < lo) L.push([a.friendly_name || e, 'bateria ' + Math.round(v) + '%', '', e, v]); } else if (e.startsWith('binary_sensor.') && o.state === 'on') L.push([a.friendly_name || e, 'słaba bateria', '', e, 0]); });
      L.sort((x, y) => x[4] - y[4]); out.push({k: 'bat', ic: 'mdi:battery-low', t: L.length ? 'Słabe baterie' : 'Baterie', sub: L.length ? L.length + ' ' + aoHlPl(L.length, 'urządzenie', 'urządzenia', 'urządzeń') + ' poniżej ' + lo + '%' : 'wszystkie powyżej ' + lo + '%', sev: L.length ? 1 : 0, L: L.map((x) => [x[0], x[1], '', x[3]])}); }
    { const hrs = PC.offH || 24, own = new Set([].concat(PC.offline || []).map((x) => x[0]).concat(PC.bats || [])), by = {};
      Object.keys(ER).forEach((e) => { const r = ER[e]; if (!r || !r.device_id || r.entity_category || r.hidden || !st[e]) return; (by[r.device_id] = by[r.device_id] || []).push(e); });
      const L = []; Object.keys(by).forEach((d) => { const D = DV[d] || {}, E = by[d]; if (D.disabled_by || E.some((e) => own.has(e) || IG.has(e)) || !E.every((e) => st[e].state === 'unavailable')) return; const t = Math.max(...E.map((e) => Date.parse(st[e].last_changed) || 0)); if (now - t >= hrs * 3600000) L.push([D.name_by_user || D.name || E[0], 'offline ' + aoHlAgo(t).replace(' temu', ''), '', E[0], t]); });
      L.sort((x, y) => x[4] - y[4]); out.push({k: 'off', ic: 'mdi:lan-disconnect', t: L.length ? 'Urządzenia offline' : 'Urządzenia', sub: L.length ? L.length + ' ' + aoHlPl(L.length, 'urządzenie', 'urządzenia', 'urządzeń') + ' bez łączności dłużej niż ' + hrs + ' godz.' : 'wszystkie w sieci', sev: L.length ? 1 : 0, L: L.map((x) => [x[0], x[1], '', x[3]]), tab: 'unav'}); }
    return out; },
  _aHlIss() {   /* sprawy do powiadomien (wazne i do uwagi) */
    if (!this._aHlOk()) return []; this._aHlLoad(); return this._aHlItems().filter((x) => x.sev >= 1).map((x) => ({cat: 'SYSTEM', sev: x.sev, text: x.t, sub: x.sub, icon: x.ic, go: 'porzadki'})); },
  _aHlHtml(C) {   /* zakladka Przeglad w widoku Porzadki */
    const T = this._aHlItems(), H = this._aHlA || {}, op = C.hlo || (C.hlo = new Set());
    const row = (x) => { const n = x.L.length, o = op.has(x.k), cls = x.sev >= 2 ? 'bad' : x.sev === 1 ? 'warn' : x.sev === 0 ? (x.n ? 'info' : 'ok') : 'na';
      const btn = (x.act ? `<button class="aohl-b" data-cl="hlact" data-v="${x.act[1]}">${esc(x.act[0])}</button>` : '') + (x.tab && n ? `<button class="aohl-b" data-cl="tab" data-v="${x.tab}">Wyłącz / ukryj</button>` : '') + (x.go ? `<button class="aohl-b" data-cl="nav" data-v="${esc(x.go)}">Otwórz</button>` : '');
      return `<div class="aohl-r ${cls}"><div class="aohl-h"><span class="aohl-i"><ha-icon icon="${x.ic}"></ha-icon></span><button class="aohl-t" ${n ? `data-cl="hlx" data-v="${x.k}"` : ''}><b>${esc(x.t)}</b><small>${esc(x.sub)}</small>${n ? `<ha-icon icon="${o ? 'mdi:chevron-up' : 'mdi:chevron-down'}"></ha-icon>` : ''}</button><span class="aohl-bs">${btn}</span></div>${o && n ? `<div class="aohl-l">${x.L.slice(0, 50).map((y) => `<${y[2] ? `button data-cl="nav" data-v="${esc(y[2])}"` : y[3] ? `button data-cl="more" data-v="${esc(y[3])}"` : 'div'} class="aohl-li"><b>${esc(y[0])}</b><small>${esc(y[1])}</small></${y[2] || y[3] ? 'button' : 'div'}>`).join('')}${n > 50 ? `<div class="aoclm">i jeszcze ${n - 50}</div>` : ''}</div>` : ''}</div>`; };
    const bad = T.filter((x) => x.sev >= 1).length;
    return `<div class="aohl-s ${bad ? 'warn' : 'ok'}"><ha-icon icon="${bad ? 'mdi:alert-circle-outline' : 'mdi:check-circle-outline'}"></ha-icon><span><b>${bad ? bad + ' ' + aoHlPl(bad, 'sprawa wymaga', 'sprawy wymagają', 'spraw wymaga') + ' uwagi' : 'Wszystko w porządku'}</b><small>${H.t ? 'sprawdzone ' + aoHlAgo(H.t) : 'sprawdzam…'}${C.hlMsg ? ' · ' + esc(C.hlMsg) : ''}</small></span><button class="aocla" data-cl="hlre" aria-label="Sprawdź teraz"><ha-icon icon="mdi:refresh"></ha-icon></button></div><div class="aoclg">${T.sort((a, b) => b.sev - a.sev).map(row).join('')}</div>`; },
  _aHlAct(a, v) {   /* akcje zakladki Przeglad; zwraca true, gdy obsluzona */
    const C = this._aCln; if (!C) return false;
    if (a === 'hlx') { const o = C.hlo || (C.hlo = new Set()); if (o.has(v)) o.delete(v); else o.add(v); this._aClnDraw(); return true; }
    if (a === 'hlre') { C.hlMsg = ''; this._aHlLoad(true); this._aClnDraw(); return true; }
    if (a === 'nav') { try { history.pushState(null, '', v); window.dispatchEvent(new CustomEvent('location-changed', {detail: {replace: false}})); } catch (e) { /* ignore */ } return true; }
    if (a === 'more') { this.dispatchEvent(new CustomEvent('hass-more-info', {detail: {entityId: v}, bubbles: true, composed: true})); return true; }
    if (a === 'hlact' && v === 'ref') { window.location.reload(); return true; }
    if (a === 'hlact' && v === 'bak') { C.hlMsg = 'tworzę kopię…'; this._aClnDraw(); this._hass.callWS({type: 'backup/generate_with_automatic_settings'}).then(() => { C.hlMsg = 'kopia w trakcie – może to potrwać kilka minut'; this._aClnDraw(); setTimeout(() => this._aHlLoad(true), 120000); }, (e) => { C.hlMsg = 'nie udało się: ' + ((e && e.message) || e); this._aClnDraw(); }); return true; }
    return false; },
});

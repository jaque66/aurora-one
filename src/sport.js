/* ===== Aurora One 2.1: pilka nozna i NBA =====
   Widok "Sport": piłka nożna (pilka), koszykówka NBA (nba) i Formuła 1 (f1, _vw_f1 w aurora-one.js) - wlaczane w Ustawieniach domu (PC.sport.fb / PC.sport.nba).
   Dane z integracji (aurora_one/sport/get - ESPN bez klucza; polskie ligi z API-Football po wpisaniu klucza przez administratora).
   Wybor lig i zakladki - na urzadzeniu (localStorage aone_fb / aone_nba). */
const AO_SP_LG = [
  ['pl.1', 'Ekstraklasa', 'pl'], ['pl.2', 'I liga', 'pl'], ['pl.cup', 'Puchar Polski', 'pl'],
  ['eng.1', 'Premier League', 'eu'], ['esp.1', 'LaLiga', 'eu'], ['ger.1', 'Bundesliga', 'eu'], ['ita.1', 'Serie A', 'eu'], ['fra.1', 'Ligue 1', 'eu'], ['ned.1', 'Eredivisie', 'eu'], ['por.1', 'Liga Portugal', 'eu'],
  ['uefa.champions', 'Liga Mistrzów', 'cup'], ['uefa.europa', 'Liga Europy', 'cup'], ['uefa.europa.conf', 'Liga Konferencji', 'cup'],
  ['fifa.world', 'Mistrzostwa świata', 'cup'], ['fifa.worldq.uefa', 'Eliminacje MŚ (Europa)', 'cup'], ['uefa.nations', 'Liga Narodów', 'cup'], ['uefa.euro', 'Mistrzostwa Europy', 'cup']];
const AO_SP_GR = [['pl', 'Polska'], ['eu', 'Ligi europejskie'], ['cup', 'Puchary i reprezentacje']];
const AO_SP_CSS = `.aosp .xsch { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; margin: 0 0 12px; padding: 2px 0; }
.aosp .xsch button { flex: none; border: 1px solid var(--s-bd, rgba(255,255,255,.14)); background: var(--s-soft, rgba(255,255,255,.06)); color: var(--s-ink, inherit); font: inherit; font-size: 13px; font-weight: 500; padding: 8px 14px; border-radius: 999px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
.aosp .xsch button.on, #root #vw .aosp .xsch button.on { background: var(--s-grn, var(--a, #3b82f6)); border-color: transparent; color: #fff; }
.aosp .xsch button :is(ha-icon, ao-i) { --mdc-icon-size: 17px; }
.aosp .xsk0 button { font-size: 14.5px; font-weight: 600; padding: 10px 18px; } .aosp .xsk0 button i { width: 8px; height: 8px; border-radius: 50%; background: var(--s-red, #ff5a5a); }
.aosp .xsch .xs-sep { flex: none; width: 1px; background: var(--s-bd, rgba(255,255,255,.14)); margin: 6px 2px; }
.aosp .vc { margin-bottom: 14px; }
.aosp .xsd { font-size: 12px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--s-mut, rgba(255,255,255,.6)); margin-top: 14px; margin-bottom: 4px; }
.aosp .xsd:first-of-type { margin-top: 0; }
.aosp .xsm { display: grid; grid-template-columns: 62px minmax(0, 1fr) 76px minmax(0, 1fr); align-items: center; gap: 8px; padding: 9px 0; border-bottom: 1px solid var(--s-bd, rgba(255,255,255,.08)); }
.aosp .xsm:last-child { border-bottom: 0; }
.aosp .xst { font-size: 13px; font-variant-numeric: tabular-nums; color: var(--s-mut, rgba(255,255,255,.65)); line-height: 1.2; }
.aosp .xsm.live .xst { color: var(--s-red, #ff5a5a); font-weight: 600; }
.aosp .xsm.live .xst::before { content: ''; display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: currentColor; margin-right: 5px; vertical-align: 1px; animation: aospb 1.4s ease-in-out infinite; }
@keyframes aospb { 50% { opacity: .25; } }
#root.lite .aosp .xsm.live .xst::before { animation: none; }
.aosp .xsn { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 14.5px; }
.aosp .xsn.h { justify-content: flex-end; text-align: right; }
.aosp .xsn span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aosp .xsn small { display: block; font-size: 11.5px; color: var(--s-mut, rgba(255,255,255,.6)); }
.aosp .xsn img { width: 26px; height: 26px; object-fit: contain; flex: none; }
.aosp .xsn.w { font-weight: 700; }
.aosp .xss { text-align: center; font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.aosp .xss.pre { font-size: 13px; font-weight: 500; color: var(--s-mut, rgba(255,255,255,.6)); }
.aosp .xsl { grid-column: 2 / -1; font-size: 11.5px; color: var(--s-mut, rgba(255,255,255,.55)); margin-top: -4px; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aosp table { width: 100%; border-collapse: collapse; font-size: 13.5px; font-variant-numeric: tabular-nums; }
.aosp th { font-size: 11.5px; font-weight: 600; color: var(--s-mut, rgba(255,255,255,.6)); text-align: right; padding: 6px 7px; min-width: 22px; }
.aosp td { padding: 7px 7px; text-align: right; border-top: 1px solid var(--s-bd, rgba(255,255,255,.08)); }
.aosp td.n, .aosp th.n { text-align: left; width: 100%; }
.aosp td.n div { display: flex; align-items: center; gap: 8px; max-width: 100%; }
.aosp td.n span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aosp td.n img { width: 20px; height: 20px; object-fit: contain; flex: none; }
.aosp td.pts { font-weight: 700; }
.aosp .xstb { overflow-x: auto; }
.aosp .xsg { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; margin: 6px 0 14px; }
.aosp .xsg button { display: flex; align-items: center; gap: 10px; border: 1px solid var(--s-bd, rgba(255,255,255,.14)); background: var(--s-soft, rgba(255,255,255,.05)); color: var(--s-ink, inherit); font: inherit; font-size: 14px; padding: 10px 12px; border-radius: 14px; cursor: pointer; text-align: left; }
.aosp .xsg button i { width: 20px; height: 20px; border-radius: 6px; border: 2px solid var(--s-mut, rgba(255,255,255,.5)); flex: none; display: grid; place-items: center; font-style: normal; font-size: 13px; font-weight: 700; }
.aosp .xsg button.on i { background: var(--s-grn, var(--a, #3b82f6)); border-color: transparent; color: #fff; }
.aosp .xsg button:disabled { opacity: .45; cursor: default; }
.aosp .xsk { display: flex; gap: 8px; flex-wrap: wrap; margin: 4px 0 6px; }
.aosp .xsk input { flex: 1 1 240px; min-width: 0; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--s-bd, rgba(255,255,255,.2)); background: var(--s-soft, rgba(255,255,255,.06)); color: var(--s-ink, inherit); font: inherit; }
.aosp .xsk button { border: 0; border-radius: 12px; padding: 10px 16px; background: var(--s-grn, var(--a, #3b82f6)); color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
.aosp .xsk button.sec { background: var(--s-soft, rgba(255,255,255,.08)); color: var(--s-ink, inherit); }
.aosp .note { font-size: 12.5px; color: var(--s-mut, rgba(255,255,255,.6)); line-height: 1.45; }
.aosp .note a { color: var(--s-grn2, var(--a, #6aa7ff)); }
.aosp .xserr { font-size: 12.5px; color: var(--tc-ffb4a0, #e8805f); margin: 0 0 10px; }
.aosp.xsmini .xsm { grid-template-columns: 50px minmax(0, 1fr) 52px minmax(0, 1fr); gap: 6px; padding: 6px 0; }
.aosp.xsmini .xsn { font-size: 13px; gap: 6px; } .aosp.xsmini .xsn img { width: 20px; height: 20px; } .aosp.xsmini .xss { font-size: 15px; } .aosp.xsmini .xss.pre { font-size: 12px; } .aosp.xsmini .xst { font-size: 12px; } .aosp.xsmini .xsl { font-size: 11px; margin-top: -2px; }
.aosp.xsmini .xsd { margin: 8px 0 2px; font-size: 11px; } .aosp.xsmini .xsd:first-child { margin-top: 0; } .aosp.xsmini .so-em { padding: 6px 0; }
.st-sp { display: flex; flex-direction: column; min-height: 0; } .st-sp .st-hd a { margin-left: auto; font-size: 12px; font-weight: 500; color: var(--s-grn2, var(--a, #6aa7ff)); cursor: pointer; text-decoration: none; } .st-sp .aosp { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; }
@media (max-width: 520px) { .aosp .xsm { grid-template-columns: 50px minmax(0, 1fr) 58px minmax(0, 1fr); gap: 6px; } .aosp .xsn { font-size: 13.5px; gap: 6px; } .aosp .xsn img { width: 22px; height: 22px; } .aosp .xss { font-size: 16px; } }`;

Object.assign(AuroraOneCard.prototype, {
  _spOn() { const s = PC.sport || {}; return [].concat(s.fb ? ['pilka'] : [], s.nba ? ['nba'] : [], PC.f1 && PC.f1.on ? ['f1'] : []); },   /* wlaczone dyscypliny */
  _spF1Own() { if (!this._pStudio || !this._pStudio()) return false; const vid = this._aVwVid('f1'); return !!((this._pStoCfg().views || {})[vid] || (this._stEd && this._stEd.vid === vid)); },   /* widok F1 ulozony przez uzytkownika z kafelkow: otwierany w tym ukladzie */
  _spF1H() { const t = this._spKTabs('f1'); return (t ? `<div class="aosp" data-blk="sptabs" style="grid-column:1/-1">${t}</div>` : '') + this._vw_f1(); },
  _spCur() {   /* dyscyplina pokazana w widoku Sport: wybrana skrotem lub zakladka, ostatnia na tym urzadzeniu, pierwsza wlaczona */
    if (this._spK) return this._spK; const L = this._spOn(); let v = ''; try { v = localStorage.getItem('aone_sport') || ''; } catch (e) { v = ''; } return this._spK = L.indexOf(v) >= 0 ? v : L[0] || 'pilka'; },
  _spKTabs(k) { const L = this._spOn(); if (L.indexOf(k) < 0) L.push(k); return L.length < 2 ? '' : `<div class="xsch xsk0">${['pilka', 'nba', 'f1'].filter((x) => L.indexOf(x) >= 0).map((x) => `<button class="${x === k ? 'on' : ''}" data-a="aospk" data-v="${x}"><ha-icon icon="${PULSE_VIEWS[x][1]}"></ha-icon>${aoT(PULSE_VIEWS[x][0])}${(x === 'f1' ? this._f1Active() : this._spLive(x)) ? `<i title="${aoT('Na żywo')}"></i>` : ''}</button>`).join('')}</div>`; },
  _spP(k) { const D = k === 'nba' ? {tab: 'mecze', conf: 0} : {lg: ['uefa.champions', 'eng.1'], f: 'all', tab: 'mecze'}; let v = null; try { v = JSON.parse(localStorage.getItem(k === 'nba' ? 'aone_nba' : 'aone_fb') || 'null'); } catch (e) { v = null; } const o = Object.assign({}, D, v && typeof v === 'object' ? v : {}); if (k !== 'nba') { o.lg = (Array.isArray(o.lg) ? o.lg : D.lg).filter((x) => AO_SP_LG.some((y) => y[0] === x)); if (o.f !== 'all' && o.lg.indexOf(o.f) < 0) o.f = 'all'; } return o; },   /* ustawienia widoku na urzadzeniu */
  _spSet(k, o) { try { localStorage.setItem(k === 'nba' ? 'aone_nba' : 'aone_fb', JSON.stringify(o)); } catch (e) { /* ignore */ } this._spH = ''; this._pVRender(true); },
  _spLgN(id) { const x = AO_SP_LG.find((y) => y[0] === id); return x ? aoT(x[1]) : id; },
  _spLoad(k, force) {   /* pobranie z integracji (bufor w integracji; tu: co 5 min, co 1 min gdy trwa mecz) */
    if (!this._hass) return; const S = this._sp = this._sp || {}, s = S[k] = S[k] || {}, P = this._spP(k), sig = k === 'nba' ? 'nba' : P.lg.join(','), live = !!(s.d && Array.isArray(s.d.matches) && s.d.matches.some((m) => m.st === 'in'));
    if (!this._spInfo && !this._spInfoP) { this._spInfoP = 1; this._hass.callWS({type: 'aurora_one/sport/info'}).then((r) => { this._spInfo = r; this._spH = ''; if (this._vw && this._vw.k === 'sport') this._pVRender(true); }).catch((e) => { this._spInfo = {key: false, quota: null, off: !!e && e.code === 'unknown_command'}; }).then(() => { this._spInfoP = 0; }); }
    if (!s.d && !s.c) { s.c = 1; const c = this._spCacheGet(k, sig); if (c) { s.d = c.d; s.ok = c.at; s.old = 1; } }   /* ostatnie znane wyniki z tego urzadzenia */
    if (s.busy || (!force && s.sig === sig && s.at && Date.now() - s.at < (live ? 60000 : 300000))) return; s.busy = 1;
    this._hass.callWS({type: 'aurora_one/sport/get', sport: k === 'nba' ? 'nba' : 'soccer', leagues: k === 'nba' ? [] : P.lg}).then((r) => { if (!r || !Array.isArray(r.matches)) throw new Error('bad'); this._spKeep(r, s.d); s.d = r; s.err = ''; s.old = 0; s.ok = r.stale ? Date.parse(r.stale) || Date.now() : Date.now(); s.st = !!r.stale; if (!Object.keys(r.errors || {}).some((x) => r.errors[x] !== 'no_key') && !r.stale) this._spCacheSet(k, sig, r); if (r && r.quota !== undefined && this._spInfo) this._spInfo.quota = r.quota; })
      .catch((e) => { s.err = (e && (e.code === 'unknown_command' ? 'old' : e.message)) || String(e); }).then(() => { s.busy = 0; s.at = Date.now(); s.sig = sig; this._spH = ''; if (this._vw && this._vw.k === 'sport') { if (this._spCur() === k) this._pVRender(true); } else if (this._pg && !this._vw) { this._pg.bento = null; this._pRender(); } }); },
  _spKeep(r, o) {   /* liga, ktorej nie udalo sie pobrac: zostaja jej ostatnie znane mecze i tabela */
    if (!o || !Array.isArray(o.matches)) return; Object.keys(r.errors || {}).forEach((lg) => { if (r.errors[lg] === 'no_key') return; const M = o.matches.filter((m) => m.lg === lg); if (M.length && !r.matches.some((m) => m.lg === lg)) { r.matches = r.matches.concat(M).sort((a, b) => (Date.parse(a.t) || 0) - (Date.parse(b.t) || 0)); } if (o.tables && o.tables[lg] && !(r.tables || {})[lg]) { r.tables = r.tables || {}; r.tables[lg] = o.tables[lg]; } }); },
  _spCacheSet(k, sig, d) { try { const v = JSON.stringify({sig, at: Date.now(), d}); if (v.length < 400000) localStorage.setItem('aone_spc_' + k, v); } catch (e) { /* ignore */ } },
  _spCacheGet(k, sig) {   /* najwyzej 3 dni; mecze, ktore w miedzyczasie musialy sie zmienic (trwajace, rozpoczete), sa pomijane */
    try { const c = JSON.parse(localStorage.getItem('aone_spc_' + k) || 'null'), now = Date.now(); if (!c || c.sig !== sig || !c.d || !Array.isArray(c.d.matches) || now - c.at > 3 * 86400000) return null;
      c.d.matches = c.d.matches.filter((m) => m.st === 'post' || (m.st === 'pre' && Date.parse(m.t) > now) || now - c.at < 600000); return c; } catch (e) { return null; } },
  _spOldH(s) {   /* informacja, z kiedy sa dane, gdy zrodlo nie odpowiada */
    if (!s.d || !s.ok || !(s.err || s.st) || s.err === 'old' || Date.now() - s.ok < 600000) return ''; const d = new Date(s.ok), t = this._spTime(s.ok), day = d.toDateString() === new Date().toDateString() ? '' : d.toLocaleDateString(AO_LNG === 'en' ? 'en-GB' : 'pl-PL', {day: 'numeric', month: 'short'}) + ', ';
    return `<div class="xserr">${esc(aoT('Źródło nie odpowiada – dane z') + ' ' + day + t)}</div>`; },
  _spTime(t) { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleTimeString(AO_LNG === 'en' ? 'en-GB' : 'pl-PL', {hour: '2-digit', minute: '2-digit'}); },
  _spDay(t) { const d = new Date(t); if (isNaN(d)) return ''; const a = new Date(); a.setHours(0, 0, 0, 0); const b = new Date(d); b.setHours(0, 0, 0, 0); const n = Math.round((b - a) / 86400000);
    return n === 0 ? aoT('Dzisiaj') : n === 1 ? aoT('Jutro') : n === -1 ? aoT('Wczoraj') : d.toLocaleDateString(AO_LNG === 'en' ? 'en-GB' : 'pl-PL', {weekday: 'long', day: 'numeric', month: 'long'}); },
  _spSt(m, nba) {   /* status meczu: godzina / minuta / koniec */
    if (m.st === 'pre') return /postpon|cancel|PST|CANC/i.test(m.name + m.det) ? aoT('Przełożony') : this._spTime(m.t);
    if (m.st === 'in') { if (/HT|half ?time/i.test(m.clock) || /HALFTIME/i.test(m.name)) return AO_LNG === 'en' ? 'HT' : 'Przerwa'; if (!nba) return m.clock; const c = m.clock || ''; let x = /^([\d:.]+) - (\d)(?:st|nd|rd|th)/i.exec(c); if (x) return 'Q' + x[2] + ' ' + x[1]; x = /^([\d:.]+) - (\d*OT)/i.exec(c); if (x) return x[2] + ' ' + x[1]; x = /^End of (\d)(?:st|nd|rd|th)/i.exec(c); if (x) return (AO_LNG === 'en' ? 'End Q' : 'Po Q') + x[1]; return c; }
    if (/postpon|PST/i.test(m.name + m.det)) return aoT('Przełożony'); if (/AET|ET\b|extra/i.test(m.clock + m.det)) return aoT('Po dogr.'); if (/PEN|penal/i.test(m.clock + m.det)) return aoT('Karne'); return /OT/.test(m.clock) ? aoT('Koniec') + ' (OT)' : aoT('Koniec'); },
  _spRow(m, nba, lgTag) {
    const sc = m.st === 'pre' ? `<b class="xss pre">–</b>` : `<b class="xss">${esc(m.h.s == null ? '' : m.h.s)} : ${esc(m.a.s == null ? '' : m.a.s)}</b>`, img = (t) => t.logo ? `<img src="${esc(t.logo)}" alt="" referrerpolicy="no-referrer">` : '';
    const side = (t, h) => `<div class="xsn ${h ? 'h' : 'a'}${m.st === 'post' && t.w ? ' w' : ''}">${h ? '' : img(t)}<span title="${esc(t.f || t.n)}">${esc(t.n)}${nba && t.rec ? `<small>${esc(t.rec)}</small>` : ''}</span>${h ? img(t) : ''}</div>`;
    const tag = [lgTag ? this._spLgN(m.lg) : '', m.note].filter(Boolean).join(' · ');
    return `<div class="xsm${m.st === 'in' ? ' live' : ''}"><div class="xst">${esc(this._spSt(m, nba))}</div>${side(m.h, true)}${sc}${side(m.a, false)}${tag ? `<div class="xsl">${esc(tag)}</div>` : ''}</div>`; },
  _spList(L, nba, lgTag, rev) {   /* mecze pogrupowane wg dni */
    const G = []; (rev ? L.slice().reverse() : L).forEach((m) => { const d = this._spDay(m.t); let g = G[G.length - 1]; if (!g || g.d !== d) { g = {d: d, L: []}; G.push(g); } g.L.push(m); });
    return G.map((g) => `<div class="xsd">${esc(g.d)}</div>${g.L.map((m) => this._spRow(m, nba, lgTag)).join('')}`).join(''); },
  _spTable(T, nba) {
    const en = AO_LNG === 'en', H = (pl, e) => en ? e : pl;   /* skroty naglowkow tabeli (bez slownika - jednoliterowe klucze moglyby sie zderzyc) */
    return T.map((g) => `${g.name ? `<div class="xsd">${esc(nba ? aoT(g.name.replace(/ Conference$/, '') === 'Eastern' ? 'Konferencja Wschodnia' : g.name.replace(/ Conference$/, '') === 'Western' ? 'Konferencja Zachodnia' : g.name) : g.name)}</div>` : ''}<div class="xstb"><table><tr><th>#</th><th class="n">${aoT('Drużyna')}</th>${nba ? `<th>${H('Z', 'W')}</th><th>${H('P', 'L')}</th><th>%</th><th>${H('Str.', 'GB')}</th><th>${H('Seria', 'Strk')}</th>` : `<th>${H('M', 'P')}</th><th>${H('Z', 'W')}</th><th>${H('R', 'D')}</th><th>${H('P', 'L')}</th><th>+/-</th><th>${H('Pkt', 'Pts')}</th>`}</tr>`
      + g.rows.map((r) => `<tr><td>${r.pos || ''}</td><td class="n"><div>${r.logo ? `<img src="${esc(r.logo)}" alt="" referrerpolicy="no-referrer">` : ''}<span>${esc(r.n)}</span></div></td>${nba ? `<td>${esc(r.w)}</td><td>${esc(r.l)}</td><td>${esc(r.pct)}</td><td>${esc(r.gb)}</td><td>${esc(en ? r.str : String(r.str || '').replace(/^W/, 'Z').replace(/^L/, 'P'))}</td>` : `<td>${esc(r.p)}</td><td>${esc(r.w)}</td><td>${esc(r.d)}</td><td>${esc(r.l)}</td><td>${esc(r.gd)}</td><td class="pts">${esc(r.pts)}</td>`}</tr>`).join('') + '</table></div>').join(''); },
  _spCfgH() {   /* wybor lig + klucz API-Football */
    const P = this._spP('pilka'), I = this._spInfo || {}, adm = !!(this._hass.user || {}).is_admin;
    const grp = AO_SP_GR.map((g) => `<div class="xsd">${aoT(g[1])}</div><div class="xsg">${AO_SP_LG.filter((x) => x[2] === g[0]).map((x) => `<button class="${P.lg.indexOf(x[0]) >= 0 ? 'on' : ''}" data-a="aosplg" data-v="${x[0]}"${x[2] === 'pl' && !I.key ? ' disabled' : ''}><i>${P.lg.indexOf(x[0]) >= 0 ? '✓' : ''}</i>${esc(aoT(x[1]))}</button>`).join('')}</div>${g[0] === 'pl' ? this._spKeyH(adm, I) : ''}`).join('');
    return `<div class="vc gl"><h4>${aoT('Ligi do śledzenia')}</h4>${grp}<div class="note">${aoT('Wybór lig dotyczy tego urządzenia. Wyniki i terminarze: ESPN (bez klucza) oraz – dla polskich lig – API-Football.')}</div><div class="xsk" style="margin-top:12px"><button data-a="aospcfg">${aoT('Gotowe')}</button></div></div>`; },
  _spKeyH(adm, I) {
    if (I.off) return `<div class="note">${aoT('Mecze wymagają ponownego uruchomienia Home Assistanta po aktualizacji Aurora One.')}</div>`;
    const q = I.quota != null ? ' · ' + aoT('pozostało dziś') + ': ' + I.quota : '';
    if (I.key) return `<div class="note">${aoT('Klucz API-Football zapisany')}${esc(q)}.</div>${adm ? `<div class="xsk"><button class="sec" data-a="aospkeydel">${aoT('Usuń klucz')}</button></div>` : ''}`;
    return `<div class="note">${aoT('Polskie ligi wymagają darmowego klucza API-Football (100 zapytań dziennie): załóż konto na dashboard.api-football.com i skopiuj klucz z zakładki Account.')}${adm ? '' : ' ' + aoT('Klucz wpisuje administrator.')}</div>${adm ? `<div class="xsk"><input id="aospkey" type="password" autocomplete="off" placeholder="${esc(aoT('Klucz API-Football'))}"><button data-a="aospkey">${aoT('Zapisz klucz')}</button></div>` : ''}`; },
  _spCss() { const R = this.shadowRoot; if (R && !R.getElementById('aospcss')) { const st = document.createElement('style'); st.id = 'aospcss'; st.textContent = AO_SP_CSS; R.appendChild(st); } },
  _spLive(k) { const s = (this._sp || {})[k]; return !!(s && s.d && Array.isArray(s.d.matches) && s.d.matches.some((m) => m.st === 'in')); },
  _spMini(k, n) {   /* skrot: na zywo + najblizsze (albo ostatnie wyniki) - kafelek i zakladka Powiadomien */
    this._spCss(); this._spLoad(k); const nba = k === 'nba', s = (this._sp || {})[k] || {}, D = s.d, P = this._spP(k);
    if (!nba && !P.lg.length) return `<div class="aosp xsmini"><div class="so-em">${aoT('Wybierz ligi do śledzenia (przycisk Ligi).')}</div></div>`;
    if (!D) return `<div class="aosp xsmini"><div class="so-em">${s.err === 'old' ? aoT('Mecze wymagają ponownego uruchomienia Home Assistanta po aktualizacji Aurora One.') : s.err ? aoT('Nie udało się pobrać meczów') : aoT('Wczytuję…')}</div></div>`;
    const M = D.matches, tag = !nba && P.lg.length > 1, live = M.filter((m) => m.st === 'in'), up = M.filter((m) => m.st === 'pre'), done = M.filter((m) => m.st === 'post');
    const L = live.concat(up).slice(0, Math.max(n, live.length)), body = L.length ? this._spList(L, nba, tag) : done.length ? this._spList(done.slice(-n), nba, tag, true) : `<div class="so-em">${aoT('Brak meczów w najbliższych dniach')}</div>`;
    return `<div class="aosp xsmini">${this._spOldH(s)}${body}</div>`; },
  _spTile(t, p, nm) { const k = t === 'nba' ? 'nba' : 'pilka', n = +p.cnt || 5;
    return `<div class="so-k st-sp">${nm(k === 'nba' ? 'Koszykówka NBA' : 'Piłka nożna', `<a data-a="go" data-go="${k}">${aoT('Więcej')} ›</a>`)}${this._spMini(k, n)}</div>`; },
  _spRender(vb, k) {
    if (!vb.parentNode) return; this._spCss();
    const nba = k === 'nba', P = this._spP(k); this._spLoad(k); const s = (this._sp || {})[k] || {}, D = s.d, I = this._spInfo || {};
    const tabs = [['mecze', 'Mecze'], ['wyniki', 'Wyniki'], ['tabela', 'Tabela']];
    let chips = tabs.map((t) => `<button class="${P.tab === t[0] ? 'on' : ''}" data-a="aosptab" data-k="${k}" data-v="${t[0]}">${aoT(t[1])}</button>`).join('');
    if (!nba) chips += `<span class="xs-sep"></span><button class="${P.f === 'all' ? 'on' : ''}" data-a="aospf" data-v="all">${aoT('Wszystkie')}</button>${P.lg.map((x) => `<button class="${P.f === x ? 'on' : ''}" data-a="aospf" data-v="${x}">${esc(this._spLgN(x))}</button>`).join('')}<button class="${this._spCfg ? 'on' : ''}" data-a="aospcfg"><ha-icon icon="mdi:tune-variant"></ha-icon>${aoT('Ligi')}</button>`;
    if (nba && P.tab === 'tabela') chips += `<span class="xs-sep"></span>${(AO_LNG === 'en' ? ['East', 'West'] : ['Wschód', 'Zachód']).map((n, i) => `<button class="${(P.conf || 0) === i ? 'on' : ''}" data-a="aospconf" data-v="${i}">${n}</button>`).join('')}`;
    let body = '';
    if (!nba && this._spCfg) body = this._spCfgH();
    else if (!nba && !P.lg.length) body = `<div class="vc gl"><div class="empty">${aoT('Wybierz ligi do śledzenia (przycisk Ligi).')}</div></div>`;
    else if (s.err === 'old' && !D) body = `<div class="vc gl"><div class="empty">${aoT('Mecze wymagają ponownego uruchomienia Home Assistanta po aktualizacji Aurora One.')}</div></div>`;
    else if (!D) body = `<div class="vc gl"><div class="empty">${s.err ? esc(aoT('Nie udało się pobrać meczów') + ': ' + s.err) : aoT('Wczytuję…')}</div></div>`;
    else {
      const E = D.errors || {}, errs = Object.keys(E).filter((x) => nba || P.f === 'all' || P.f === x).map((x) => (nba ? 'NBA' : this._spLgN(x)) + ': ' + aoT(E[x] === 'no_key' ? 'wymaga klucza API-Football' : E[x] === 'quota' ? 'wyczerpany dzienny limit API-Football' : 'nie udało się pobrać')), eh = errs.length ? `<div class="xserr">${esc(errs.join(' · '))}</div>` : '';
      const M = D.matches.filter((m) => nba || P.f === 'all' || m.lg === P.f), tag = !nba && P.f === 'all' && P.lg.length > 1;
      if (P.tab === 'tabela') {
        let T = []; if (nba) { const t = (D.tables || {}).nba || []; T = t[P.conf || 0] ? [t[P.conf || 0]] : t; } else { const lg = P.f !== 'all' ? P.f : P.lg.find((x) => (D.tables || {})[x]); T = lg ? (D.tables || {})[lg] || [] : []; if (T.length && P.f === 'all') T = T.map((g, i) => Object.assign({}, g, {name: (i ? '' : this._spLgN(lg)) + (g.name && T.length > 1 ? (i ? '' : ' · ') + g.name : '')})); }
        body = `<div class="vc gl">${eh}${T.length ? this._spTable(T, nba) : `<div class="empty">${aoT('Brak tabeli dla tej ligi')}</div>`}</div>`;
      } else {
        const live = M.filter((m) => m.st === 'in'), up = M.filter((m) => m.st === 'pre'), done = M.filter((m) => m.st === 'post');
        body = P.tab === 'wyniki' ? `<div class="vc gl">${eh}${done.length ? this._spList(done, nba, tag, true) : `<div class="empty">${aoT('Brak wyników z ostatnich dni')}</div>`}</div>`
          : `${live.length ? `<div class="vc gl"><h4>${aoT('Na żywo')}</h4>${live.map((m) => this._spRow(m, nba, tag)).join('')}</div>` : ''}<div class="vc gl">${eh}${up.length ? this._spList(up, nba, tag) : `<div class="empty">${aoT('Brak meczów w najbliższych dniach')}</div>`}</div>`;
      }
    }
    this._spOn().forEach((x) => { if (x !== k && x !== 'f1') this._spLoad(x); }); const h = `<div class="aosp">${this._spKTabs(k)}<div class="xsch">${chips}</div>${this._spCfg && !nba ? '' : this._spOldH(s)}${body}</div>`;
    if (this._spH !== h || !vb.querySelector('.aosp')) { const y = vb.querySelector('.aosp') ? vb.scrollTop : 0; this._spH = h; vb.innerHTML = h; if (y) vb.scrollTop = y; } },
  _spAct(a, b) {
    if (a === 'aospk') { if (b.dataset.v === 'f1' && this._spF1Own()) { this._pOpen('f1'); return; } this._spK = b.dataset.v; try { localStorage.setItem('aone_sport', this._spK); } catch (e) { /* ignore */ } this._spCfg = false; this._spH = ''; this._pVRender(true); try { this._aRbDraw(); } catch (e) { /* ignore */ } return; }
    const k = this._spCur(), P = this._spP(k);
    if (a === 'aosptab') { P.tab = b.dataset.v; this._spCfg = false; this._spSet(k, P); return; }
    if (a === 'aospf') { P.f = b.dataset.v; this._spCfg = false; this._spSet(k, P); return; }
    if (a === 'aospconf') { P.conf = +b.dataset.v || 0; this._spSet(k, P); return; }
    if (a === 'aospcfg') { this._spCfg = !this._spCfg; this._spH = ''; if (!this._spCfg) this._spLoad('pilka', true); this._pVRender(true); return; }
    if (a === 'aosplg') { const v = b.dataset.v, i = P.lg.indexOf(v); if (i >= 0) P.lg.splice(i, 1); else P.lg.push(v); this._spSet(k, P); return; }
    if (a === 'aospkey' || a === 'aospkeydel') { const inp = this.shadowRoot.getElementById('aospkey'), key = a === 'aospkey' ? ((inp && inp.value) || '').trim() : ''; if (a === 'aospkey' && !key) return;
      this._pToast(aoT(key ? 'Sprawdzam klucz…' : 'Usuwam klucz…')); this._hass.callWS({type: 'aurora_one/sport/key', key: key}).then((r) => { this._spInfo = Object.assign({}, this._spInfo || {}, r); if (key && P.lg.indexOf('pl.1') < 0) { P.lg.unshift('pl.1'); this._spSet(k, P); } this._pToast(aoT(key ? 'Klucz zapisany – polskie ligi dostępne' : 'Klucz usunięty')); this._spH = ''; this._pVRender(true); })
        .catch((e) => this._pToast(aoT(e && e.code === 'invalid_key' ? 'Nieprawidłowy klucz API-Football' : 'Nie udało się zapisać klucza') + (e && e.code !== 'invalid_key' && e.message ? ': ' + e.message : ''))); } },
});

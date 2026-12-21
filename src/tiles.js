/* ===== Aurora One 2.0 (etap 6): opcje kafelkow opisane schematem =====
   Jedna definicja na typ kafelka: pola panelu edytora (Tresc), wartosci domyslne i sprawdzanie. Panel, zapis zmian i ostrzezenia
   powstaja z tej definicji (editor.js: _aoeTs). Etykiety sa po polsku - tlumaczy je slownik (i18n). Zapis jak dotad:
   wartosc rowna domyslnej = brak klucza w konfiguracji.
   Pola: {k, t, l, d, ph, e (pusta opcja), o (opcje [[wartosc, etykieta]] albo funkcja ctx), re (domena encji), f (filtr encji), num, req, show(p), sub}
   Typy: bool, sel, ent (lista encji), entx (encja z podpowiedziami), text, num, color, note, row (pola obok siebie: r), html (h(ctx, p)). */
const AO_TS_NAME = {k: 'n', t: 'text', l: 'Nazwa', ph: 'z encji'};
const AO_TS_WE = {k: 'we', t: 'ent', l: 'Encja pogody', re: /^weather\./, e: 'domyślna (z konfiguracji)'};
const AO_TS = {
  clock: [{k: 'hello', t: 'bool', l: 'Powitanie', d: true}, {k: 'date', t: 'bool', l: 'Data', d: true}, {k: 'sec', t: 'bool', l: 'Sekundy'}, {k: 'wx', t: 'bool', l: 'Z pogodą'}, Object.assign({show: (p) => !!p.wx}, AO_TS_WE)],
  weather: [AO_TS_WE, {k: 'te', t: 'ent', l: 'Czujnik temperatury', re: /^sensor\./, f: (o) => o.attributes.device_class === 'temperature', e: 'z encji pogody / domyślny'},
    {k: 'he', t: 'ent', l: 'Czujnik wilgotności', re: /^sensor\./, f: (o) => o.attributes.device_class === 'humidity', e: 'z encji pogody / domyślny'},
    {k: 'desc', t: 'bool', l: 'Opis pogody', d: true}, {k: 'hum', t: 'bool', l: 'Wilgotność', d: true}, {k: 'fx', t: 'bool', l: 'Animacja pogody w tle', d: true},
    {k: 'fc', t: 'sel', l: 'Prognoza', o: [['h', 'godzinowa'], ['d', 'dzienna']], e: 'bez prognozy'}, {k: 'n', t: 'sel', l: 'Liczba pozycji prognozy', o: [2, 3, 4, 5, 6, 8].map((x) => [String(x), String(x)]), num: true, d: 4, show: (p) => !!p.fc}],
  rsec: [{k: 's', t: 'sel', l: 'Sekcja', o: () => Object.keys(AO_RSEC).map((k) => [k, AO_RSEC[k]]), req: true}, {t: 'note', sub: 'Sekcja widoku pokoju – pokazuje dane bieżącego pokoju. W widoku jej wysokość dopasowuje się do treści; tu ustawiasz kolejność, kolumnę i szerokość.'}],
  alerts: [{k: 'n', t: 'text', l: 'Tekst, gdy nie ma alarmów', ph: 'Brak alarmów i ostrzeżeń'}, {k: 'ib', t: 'sel', l: 'Tło pojedynczych alarmów', o: [['none', 'przezroczyste']], e: 'domyślne (karty)'}, {t: 'note', sub: 'Tło całego kafelka zmieniasz w zakładce Styl.'}],
  vac: [{k: 'e', t: 'ent', l: 'Odkurzacz', re: /^vacuum\./, e: 'pierwszy z konfiguracji'}, AO_TS_NAME],
  air: [{k: 'pm', t: 'ent', l: 'Czujnik PM2.5', re: /^sensor\./, f: (o) => /pm25|pm2_5|pm2\.5/i.test(o.entity_id + ' ' + (o.attributes.device_class || '') + ' ' + (o.attributes.friendly_name || '')), e: 'z konfiguracji'}, {k: 'pu', t: 'ent', l: 'Oczyszczacz', re: /^fan\./, e: 'z konfiguracji'}],
  thermo: [{k: 'e', t: 'ent', l: 'Termostat', re: /^climate\./, e: 'pierwszy z konfiguracji'}, AO_TS_NAME],
  camera: [{k: 'e', t: 'ent', l: 'Kamera', re: /^camera\./, e: '— wybierz —', req: true}, AO_TS_NAME],
  alarm: [{k: 'e', t: 'ent', l: 'Centrala alarmu', re: /^alarm_control_panel\./, e: 'pierwsza z HA'}, AO_TS_NAME],
  slider: [{k: 'e', t: 'ent', l: 'Encja', re: /^(light|cover|input_number|number|media_player|fan)\./, dom: true, e: '— wybierz —', req: true}, AO_TS_NAME],
  todo: [{k: 'e', t: 'ent', l: 'Lista', re: /^todo\./, e: 'pierwsza z HA'}, AO_TS_NAME, {k: 'lim', t: 'sel', l: 'Ile pozycji pokazać', o: [4, 6, 8, 10, 15, 20].map((x) => [String(x), String(x)]), num: true, e: '8'}],
  climatectl: [{k: 'lay', t: 'sel', l: 'Wygląd', o: [['panel', 'Panel: −/+, zasilanie i tryby']], e: 'Kafelek z gestem (przeciąganie)'}, {k: 'e', t: 'ent', l: 'Termostat / klimatyzator', re: /^climate\./, e: '— wybierz —', req: true},
    {k: 'n', t: 'text', l: 'Nazwa na kafelku', ph: (C, p) => (p.e ? C.fn(p.e) : 'nazwa encji')}, {t: 'note', sub: 'Ogrzewanie i klimatyzacja. Na kafelku: przeciągnij palcem w lewo / prawo, aby zmienić temperaturę zadaną (w trybie auto przesuwa się cały zakres od–do); dotknij, aby wyłączyć albo włączyć w ostatnio używanym trybie; przytrzymaj, aby otworzyć okienko z trybami (grzanie, chłodzenie, auto, osuszanie, wentylator), presetami, siłą wentylatora, nawiewem i wilgotnością. Ikonę zmienisz w zakładce Styl → Ikony.'}],
  gauge: [{k: 'e', t: 'entx', l: 'Czujnik', re: /^(sensor|input_number|number)\./, num: true, ph: 'np. sensor.temperatura', req: true}, AO_TS_NAME,
    {t: 'row', r: [{k: 'min', t: 'num', l: 'Minimum', ph: '0'}, {k: 'max', t: 'num', l: 'Maksimum', ph: '100'}]},
    {t: 'row', r: [{k: 'w', t: 'num', l: 'Ostrzeżenie od', ph: '—'}, {k: 'c', t: 'num', l: 'Alarm od', ph: '—'}, {k: 'u', t: 'text', l: 'Jednostka', ph: 'z encji'}]}],
  graph: [{k: 'e', t: 'entx', l: 'Czujnik (wykres z 24 h)', re: /^(sensor|input_number|number)\./, num: true, ph: 'np. sensor.temperatura', req: true}, AO_TS_NAME, {k: 'col', t: 'color', l: 'Kolor linii', d: '#6ea8ff'}],
};
const AO_TS_CHK = {   /* reguly miedzy polami */
  gauge: (p) => (p.min != null && p.min !== '' && p.max != null && p.max !== '' && +p.min >= +p.max ? ['Minimum musi być mniejsze od maksimum'] : []),
};
function aoTsFields(t) { const out = []; (AO_TS[t] || []).forEach((f) => { if (f.t === 'row') out.push(...f.r); else out.push(f); }); return out; }
function aoTsDef(t) { const o = {}; aoTsFields(t).forEach((f) => { if (f.k && f.d !== undefined) o[f.k] = f.d; }); return o; }   /* wartosci domyslne kafelka */
function aoTsV(t, p, k) { const v = (p || {})[k]; if (v !== undefined && v !== null && v !== '') return v; const f = aoTsFields(t).find((x) => x.k === k); return f ? f.d : undefined; }   /* wartosc albo domyslna */
function aoTsParse(f, x) {   /* wartosc pola z formularza -> do zapisu (domyslna = brak klucza) */
  let v; if (f.t === 'bool') v = !!x.checked; else if (f.t === 'sel' || f.t === 'ent') v = x.value ? (f.num ? +x.value : x.value) : undefined; else v = String(x.value || '').trim() || undefined;
  if (v !== undefined && f.d !== undefined && String(v).toLowerCase() === String(f.d).toLowerCase()) v = undefined; if (f.t === 'bool' && v === false && f.d === undefined) v = undefined; return v; }
function aoTsCheck(t, p, hass) {   /* ostrzezenia: brak wymaganego pola, nieistniejaca encja, zla domena, liczba */
  const st = (hass && hass.states) || {}, W = []; p = p || {};
  aoTsFields(t).forEach((f) => { if (!f.k || (f.show && !f.show(p))) return; const v = p[f.k], has = v !== undefined && v !== null && v !== '';
    if (!has) { if (f.req) W.push(`Uzupełnij: ${f.l}`); return; }
    if (f.t === 'ent' || f.t === 'entx') { if (!st[v]) W.push(`${f.l}: encja ${v} nie istnieje`); else if (f.re && !f.re.test(v)) W.push(`${f.l}: encja ${v} ma nieodpowiedni typ`); else if (f.num && isNaN(parseFloat(st[v].state)) && !['unavailable', 'unknown'].includes(st[v].state)) W.push(`${f.l}: ${v} nie podaje liczby`); }
    if (f.t === 'num' && isNaN(parseFloat(String(v).replace(',', '.')))) W.push(`${f.l}: to nie jest liczba`); });
  return W.concat(AO_TS_CHK[t] ? AO_TS_CHK[t](p) : []); }
function aoTsHtml(t, p, C) {   /* pola panelu (C: {h, fn, ents, esc}) */
  p = p || {}; const one = (f) => { if (f.show && !f.show(p)) return ''; const v = p[f.k], lb = f.l ? `<label class="f">${esc(f.l)}</label>` : '';
    if (f.t === 'note') return `<div class="sub" style="margin-top:6px">${esc(f.sub)}</div>`;
    if (f.t === 'html') return f.h(C, p);
    if (f.t === 'row') return `<div class="row" style="gap:6px">${f.r.map((g) => `<div style="flex:1;min-width:0">${one(g)}</div>`).join('')}</div>`;
    if (f.t === 'bool') return `<label class="c"><input type="checkbox" data-tsk="${f.k}"${(v === undefined ? !!f.d : !!v) ? ' checked' : ''}>${esc(f.l)}</label>`;
    if (f.t === 'sel' || f.t === 'ent') { const O = f.t === 'ent' ? C.ents(f.re, f.f).filter((e) => !/browser_mod/i.test(e)).map((e) => [e, C.fn(e) + (f.dom ? ' · ' + e.split('.')[0] : '')]) : (typeof f.o === 'function' ? f.o(C) : f.o), cur = v === undefined || v === null ? (f.e === undefined && f.d !== undefined ? String(f.d) : '') : String(v);
      const O2 = cur && !O.some((o) => String(o[0]) === cur) ? O.concat([[cur, cur + ' (teraz brak)']]) : O;
      return lb + `<select data-tsk="${f.k}">${f.e !== undefined ? `<option value="">${esc(f.e)}</option>` : ''}${O2.map((o) => `<option value="${esc(String(o[0]))}"${String(o[0]) === cur ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`; }
    if (f.t === 'entx') { const id = 'tsl_' + f.k; return lb + `<input type="text" list="${id}" data-tsk="${f.k}" value="${esc(v || '')}" placeholder="${esc(f.ph || '')}"><datalist id="${id}">${C.ents(f.re, f.f).filter((e) => !f.num || !isNaN(parseFloat(C.h.states[e].state))).map((e) => `<option value="${esc(e)}">${esc(C.fn(e))}</option>`).join('')}</datalist>`; }
    if (f.t === 'color') return lb + `<input type="color" data-tsk="${f.k}" value="${esc(v || f.d || '#6ea8ff')}" style="width:100%;height:38px">`;
    return lb + `<input type="text" data-tsk="${f.k}" value="${esc(v != null ? v : '')}" placeholder="${esc((typeof f.ph === 'function' ? f.ph(C, p) : f.ph) || (f.d !== undefined ? String(f.d) : ''))}"${f.t === 'num' ? ' inputmode="decimal"' : ''}>`; };
  const W = aoTsCheck(t, p, C.h);
  return (W.length ? `<div class="aots-w">${W.map((x) => `<div>⚠ ${esc(x)}</div>`).join('')}</div>` : '') + (AO_TS[t] || []).map(one).join(''); }

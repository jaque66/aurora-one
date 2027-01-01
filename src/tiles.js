/* ===== Aurora One 2.0 (etap 6): opcje kafelkow opisane schematem =====
   Jedna definicja na typ kafelka: pola panelu edytora (Tresc), wartosci domyslne i sprawdzanie. Panel, zapis zmian i ostrzezenia
   powstaja z tej definicji (editor.js: _aoeTs). Etykiety sa po polsku - tlumaczy je slownik (i18n). Zapis jak dotad:
   wartosc rowna domyslnej = brak klucza w konfiguracji.
   Pola: {k, ks (klucze ustawiane przez blok html), t, l, d, ph, e (pusta opcja), o (opcje [[wartosc, etykieta]] albo funkcja ctx), re (domena encji), f (filtr encji), num, req, show(p), sub}
   Typy: bool, sel, ent (lista encji), entx (encja z podpowiedziami), text, num, color, note, row (pola obok siebie: r), html (h(ctx, p)). */
const AO_TS_NAME = {k: 'n', t: 'text', l: 'Nazwa', ph: 'z encji'};
const AO_TS_WE = {k: 'we', t: 'ent', l: 'Encja pogody', re: /^weather\./, e: 'domyślna (z konfiguracji)'};
const AO_TS = {
  clock: [{k: 'hello', t: 'bool', l: 'Powitanie', d: true}, {k: 'date', t: 'bool', l: 'Data', d: true}, {k: 'sec', t: 'bool', l: 'Sekundy'}, {k: 'wx', t: 'bool', l: 'Z pogodą'}, Object.assign({show: (p) => !!p.wx}, AO_TS_WE)],
  weather: [AO_TS_WE, {k: 'te', t: 'ent', l: 'Czujnik temperatury', re: /^sensor\./, f: (o) => o.attributes.device_class === 'temperature', e: 'z encji pogody / domyślny'},
    {k: 'he', t: 'ent', l: 'Czujnik wilgotności', re: /^sensor\./, f: (o) => o.attributes.device_class === 'humidity', e: 'z encji pogody / domyślny'},
    {k: 'desc', t: 'bool', l: 'Opis pogody', d: true}, {k: 'hum', t: 'bool', l: 'Wilgotność', d: true}, {k: 'fx', t: 'bool', l: 'Animacja pogody w tle', d: true},
    {k: 'fc', t: 'sel', l: 'Prognoza', o: [['h', 'godzinowa'], ['d', 'dzienna']], e: 'bez prognozy'}, {k: 'n', t: 'sel', l: 'Liczba pozycji prognozy', o: [2, 3, 4, 5, 6, 8].map((x) => [String(x), String(x)]), num: true, d: 4, show: (p) => !!p.fc}],
  rsec: [{k: 's', t: 'sel', l: 'Sekcja', o: () => Object.keys(AO_RSEC).map((k) => [k, AO_RSEC[k]]), req: true},
    {k: 'pr', t: 'sel', l: 'Wyślij na panel', e: 'panel otwartego pokoju', show: (p) => p.s === 'panel', o: (C) => C.c._roomsL().filter((r) => r.msg).map((r) => { const q = C.c._aPnl(r); return [r.id, (q.n || r.name) + (q.on === false ? ' – niedostępny' : '')]; })},
    {t: 'note', show: (p) => p.s === 'panel', sub: 'Domyślnie wiadomość trafia na panel pokoju, który jest otwarty. Po wybraniu panelu trafi zawsze na niego. Adres panelu ustawiasz w Ustawieniach domu → Pokoje → pokój → „Temat MQTT wiadomości”.'}, {t: 'note', sub: 'Sekcja widoku pokoju – pokazuje dane bieżącego pokoju. W widoku jej wysokość dopasowuje się do treści; tu ustawiasz kolejność, kolumnę i szerokość.'}],
  alerts: [{k: 'n', t: 'text', l: 'Tekst, gdy nie ma alarmów', ph: 'Brak alarmów i ostrzeżeń'}, {k: 'ib', t: 'sel', l: 'Tło pojedynczych alarmów', o: [['none', 'przezroczyste']], e: 'domyślne (karty)'}, {t: 'note', sub: 'Tło całego kafelka zmieniasz w zakładce Styl.'}],
  vac: [{k: 'e', t: 'ent', l: 'Odkurzacz', re: /^vacuum\./, e: 'pierwszy z konfiguracji'}, AO_TS_NAME],
  air: [{k: 'pm', t: 'ent', l: 'Czujnik PM2.5', re: /^sensor\./, f: (o) => /pm25|pm2_5|pm2\.5/i.test(o.entity_id + ' ' + (o.attributes.device_class || '') + ' ' + (o.attributes.friendly_name || '')), e: 'z konfiguracji'}, {k: 'pu', t: 'ent', l: 'Oczyszczacz', re: /^fan\./, e: 'z konfiguracji'}],
  thermo: [{k: 'e', t: 'ent', l: 'Termostat', re: /^climate\./, e: 'pierwszy z konfiguracji'}, AO_TS_NAME],
  week: [AO_TS_NAME],
  kid: [{k: 'e', t: 'ent', l: 'Lista zadań dziecka', re: /^todo\.zadania_/, e: 'pierwsze dziecko'}, AO_TS_NAME],
  search: [{k: 'n', t: 'text', l: 'Napis', ph: 'Szukaj w domu…'}, {t: 'note', sub: 'Dotknięcie otwiera wyszukiwarkę urządzeń, pokoi, widoków i scen. W wąskim kafelku widać samą lupę.'}],
  qr: [{k: 'x', t: 'text', l: 'Tekst kodu QR', ph: 'adres strony, numer, wiadomość…', req: true}, {k: 'n', t: 'text', l: 'Podpis pod kodem', ph: 'bez podpisu'}, {t: 'note', sub: 'Wi-Fi dla gości: wpisz WIFI:T:WPA;S:nazwa sieci;P:hasło;; – telefon połączy się po zeskanowaniu. Tekst widzi każdy, kto ma dostęp do dashboardu. Im dłuższy tekst, tym większy kafelek jest potrzebny.'}],
  camera: [{k: 'e', t: 'ent', l: 'Kamera', re: /^camera\./, e: '— wybierz —', req: true}, AO_TS_NAME, {k: 'lv', t: 'sel', l: 'Obraz', o: [['live', 'zawsze na żywo']], e: 'zdjęcie co sekundę'}, {t: 'note', sub: 'Przycisk ▶ na kafelku włącza obraz na żywo na 5 minut. „Zawsze na żywo” obciąża słabszy tablet i sieć.'}],
  alarm: [{k: 'e', t: 'ent', l: 'Centrala alarmu', re: /^alarm_control_panel\./, e: 'pierwsza z HA'}, AO_TS_NAME],
  slider: [{k: 'e', t: 'ent', l: 'Encja', re: /^(light|cover|input_number|number|media_player|fan)\./, dom: true, e: '— wybierz —', req: true}, AO_TS_NAME],
  todo: [{k: 'e', t: 'ent', l: 'Lista', re: /^todo\./, e: 'pierwsza z HA'}, AO_TS_NAME, {k: 'lim', t: 'sel', l: 'Ile pozycji pokazać', o: [4, 6, 8, 10, 15, 20].map((x) => [String(x), String(x)]), num: true, e: '8'}],
  climatectl: [{k: 'lay', t: 'sel', l: 'Wygląd', o: [['panel', 'Panel: −/+, zasilanie i tryby']], e: 'Kafelek z gestem (przeciąganie)'}, {k: 'e', t: 'ent', l: 'Termostat / klimatyzator', re: /^climate\./, e: '— wybierz —', req: true},
    {k: 'n', t: 'text', l: 'Nazwa na kafelku', ph: (C, p) => (p.e ? C.fn(p.e) : 'nazwa encji')}, {t: 'note', sub: 'Ogrzewanie i klimatyzacja. Na kafelku: przeciągnij palcem w lewo / prawo, aby zmienić temperaturę zadaną (w trybie auto przesuwa się cały zakres od–do); dotknij, aby wyłączyć albo włączyć w ostatnio używanym trybie; przytrzymaj, aby otworzyć okienko z trybami (grzanie, chłodzenie, auto, osuszanie, wentylator), presetami, siłą wentylatora, nawiewem i wilgotnością. Ikonę zmienisz w zakładce Styl → Ikony.'}],
  gauge: [{k: 'e', t: 'entx', l: 'Czujnik', re: /^(sensor|input_number|number)\./, num: true, ph: 'np. sensor.temperatura', req: true}, AO_TS_NAME,
    {t: 'row', r: [{k: 'min', t: 'num', l: 'Minimum', ph: '0'}, {k: 'max', t: 'num', l: 'Maksimum', ph: '100'}]},
    {t: 'row', r: [{k: 'w', t: 'num', l: 'Ostrzeżenie od', ph: '—'}, {k: 'c', t: 'num', l: 'Alarm od', ph: '—'}, {k: 'u', t: 'text', l: 'Jednostka', ph: 'z encji'}]}],
  graph: [{k: 'e', t: 'entx', l: 'Czujnik (wykres z 24 h)', re: /^(sensor|input_number|number)\./, num: true, ph: 'np. sensor.temperatura', req: true}, AO_TS_NAME, {k: 'col', t: 'color', l: 'Kolor linii', d: '#6ea8ff'}],
  lights: [{k: 'n', t: 'text', l: 'Nazwa kafelka', ph: 'Światła'}, {k: 'off', t: 'bool', l: 'Przycisk „Zgaś”', d: true},
    {k: 'e', t: 'list', l: 'Wyświetlane światła (bez zaznaczenia = z konfiguracji)', re: /^light\./, id: true, hmax: 260},
    {t: 'blk', b: 'ord', of: (C, p) => aoTsOn(p.e) || (C.c._pLP ? (C.c._pLP || []).map((x) => x[0]) : C.ents(/^light\./).filter((e) => !/browser_mod/i.test(e)))}, {t: 'blk', b: 'nm', of: (C, p) => aoTsOn(p.e) || (C.c._pLP ? (C.c._pLP || []).map((x) => x[0]) : C.ents(/^light\./).filter((e) => !/browser_mod/i.test(e)))}],
  covers: [{k: 'n', t: 'text', l: 'Nazwa kafelka', ph: 'Zasłony i bramy'}, {k: 'e', t: 'list', l: 'Encje (bez zaznaczenia = z konfiguracji)', re: /^cover\./, none: 'Brak encji cover'},
    {t: 'blk', b: 'ord', of: (C, p) => aoTsOn(p.e) || C.ents(/^cover\./)}, {t: 'blk', b: 'nm', of: (C, p) => aoTsOn(p.e) || C.ents(/^cover\./)}],
  people: [{k: 'n', t: 'text', l: 'Nazwa kafelka', ph: 'Domownicy'}, {k: 'e', t: 'list', l: 'Osoby (bez zaznaczenia = wszystkie)', re: /^person\./, none: 'Brak encji'},
    {t: 'blk', b: 'ord', of: (C, p) => aoTsOn(p.e) || C.ents(/^person\./)}, {t: 'blk', b: 'nm', of: (C, p) => aoTsOn(p.e) || C.ents(/^person\./)}],
  timers: [{k: 'n', t: 'text', l: 'Nazwa kafelka', ph: 'Minutniki'}, {k: 'e', t: 'list', l: 'Minutniki (bez zaznaczenia = wszystkie)', re: /^timer\./, none: 'Brak encji'},
    {t: 'blk', b: 'ord', of: (C, p) => aoTsOn(p.e) || C.ents(/^timer\./)}, {t: 'blk', b: 'nm', of: (C, p) => aoTsOn(p.e) || C.ents(/^timer\./)}],
  guard: [{k: 'kids', t: 'list', l: 'Telefony (bez zaznaczenia = wszystkie)', o: (C) => (C.c._pStoGuards ? C.c._pStoGuards() : []).map((g) => [g.id, g.name]), none: 'Brak telefonów Aurora Guard w konfiguracji.'}],
  cal: [{k: 'nd', t: 'bool', l: 'Imieniny', d: true}, {k: 'plain', t: 'bool', l: 'Bez tła'}, {k: 'cals', t: 'list', l: 'Kalendarze (bez zaznaczenia = z konfiguracji)', re: /^calendar\./}],
  notes: [{k: 'ev', t: 'bool', l: 'Na telefonie przełącznik Powiadomienia / Wydarzenia', d: true}, {k: 'tabs', t: 'list', l: 'Zakładki (bez zaznaczenia = wszystkie)', o: [['all', 'Wszystkie'], ['al', 'Alarmy'], ['in', 'Informacje'], ['sk', 'Szkoła'], ['sy', 'System (administrator)'], ['fu', 'Paliwa'], ['pn', 'Piłka nożna'], ['nb', 'NBA']]},
    {k: 'n', t: 'sel', l: 'Liczba pozycji', o: [3, 4, 5, 6, 8, 10, 12].map((x) => [String(x), String(x)]), num: true, e: 'domyślnie', show: (p) => !p.mq}, {k: 'mq', t: 'bool', l: 'Przewijaj automatycznie, gdy się nie mieszczą (tablet i komputer)'}],
  media: [{k: 'auto', t: 'bool', l: 'Pokazuj aktualnie grający odtwarzacz (kilka – przełączanie przeciągnięciem w lewo / prawo)'},
    {k: 'idle', t: 'bool', val: 'pick', l: 'Gdy nic nie gra: „Nic nie gra”, a po dotknięciu wybór urządzenia', show: (p) => !!p.auto},
    {k: 'e', t: 'ent', l: (p) => (p.auto ? 'Gdy nic nie gra, pokazuj' : 'Odtwarzacz'), re: /^media_player\./, e: (p) => (p.auto ? '— pierwszy wstrzymany —' : '— wybierz —'), show: (p) => !(p.auto && p.idle === 'pick')},
    {k: 'es', t: 'list', l: 'Odtwarzacze do śledzenia i wyboru (bez zaznaczenia = wszystkie)', re: /^media_player\./, hmax: 220, show: (p) => !!p.auto},
    AO_TS_NAME, {k: 'pw', t: 'bool', l: 'Przycisk włączania'}, {k: 'cp', t: 'sel', l: 'Przyciski sterowania', o: [['r', 'z prawej'], ['b', 'pod tytułem']], e: 'automatycznie (szeroki kafelek – z prawej)'}],
  roomnav: [{k: 'hide', t: 'list', inv: true, l: 'Pokoje na pasku', o: (C) => C.c._roomsL().map((r) => [r.id, r.name])}, {k: 'ic', t: 'bool', l: 'Ikony pokoi'},
    {t: 'note', sub: 'Przewijany pasek pokoi – dotknięcie przełącza widok pokoju; bieżący pokój jest podświetlony. Najlepiej na górze widoku pokoju.'}],
  entity: [{k: 'e', t: 'ent', l: 'Przełącznik / akcja', re: /^(light|switch|input_boolean|script|scene|button|input_button|fan|lock)\./, dom: true, e: '— wybierz —', req: true, show: (p) => p.mode === 'button'},
    {k: 'e', t: 'entx', l: 'Encja', re: /^[a-z_]+\./, ph: 'np. sensor.temperatura', req: true, show: (p) => p.mode !== 'button'},
    AO_TS_NAME, {k: 'ic', t: 'icon', l: 'Ikona', ph: 'z encji'}, {k: 'mode', t: 'sel', l: 'Działanie', o: [['value', 'wartość (dotknięcie = szczegóły)'], ['button', 'przycisk (włącz / wyłącz / uruchom)']], e: 'automatycznie'}],
  lightctl: [{k: 'e', t: 'ent', l: 'Światło', re: /^light\./, e: '— wybierz —', req: true}, {k: 'n', t: 'text', l: 'Nazwa na kafelku', ph: (C, p) => (aoTs1(p.e) ? C.fn(aoTs1(p.e)) : 'nazwa encji')},
    {k: 'ic', t: 'icon', l: 'Ikona', ph: 'ikona encji', d0: 'mdi:lightbulb-on-outline'},
    {t: 'html', h: (C, p) => { const e0 = aoTs1(p.e), CM = ((C.h.states[e0] || {}).attributes || {}).supported_color_modes || [], hasC = CM.some((m) => ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'].indexOf(m) >= 0);
      return `<div class="sub" style="margin-top:10px">${esc('Na kafelku: przeciągnij palcem w lewo / prawo, aby zmienić jasność; dotknij, aby włączyć lub wyłączyć; przytrzymaj, aby otworzyć okienko z pozostałymi ustawieniami (barwa bieli, kolor, efekty).')}${e0 ? ' ' + esc(hasC ? 'To światło obsługuje kolory – ikona na końcu paska przełącza tryb jasność / kolor (w trybie koloru przeciągnięcie zmienia barwę).' : 'To światło nie obsługuje kolorów – przełącznik trybu jest ukryty.') : ''}</div>`; }}],
  vsec: [{t: 'html', ks: ['we', 'wr', 'v'], h: (C, p) => (p.v === 'pogoda' ? C.self._aoeWxSel(C.h, C.fn, p.we, p.wr, 'z widoku / konfiguracji') : '')},
    {k: 's', t: 'sel', l: 'Sekcja', o: (C, p) => C.c._aViewSecs(p.v).map((x) => [x.k, x.n])},
    {t: 'html', h: (C, p) => `<div class="sub" style="margin-top:6px">Sekcja widoku <b>${esc((PULSE_VIEWS[p.v] || [p.v])[0])}</b> – wygląda i działa jak w gotowym widoku. W widoku z sekcjami jej wysokość dopasowuje się do treści; na ekranie głównym ma rozmiar kafelka (treść przewija się).</div>`}],
  ribbon: [{t: 'note', sub: 'Wstęga domu: pierścień splecionych nitek w kolorach stanu domu (uwagi, powietrze, światła, komfort) z procentem zdrowia domu; co jakiś czas zamienia się w znak statusu. Dotknięcie otwiera szczegóły.'}],
  pulse: [{t: 'note', sub: 'Puls domu: pierścień z 4 łukami (uwagi, powietrze, światła, komfort) i procent zdrowia domu. Dotknięcie otwiera szczegóły.'}],
  banner: [{k: 'bh', t: 'bool', l: 'Domek / Puls domu / Wstęga', d: true}, {k: 'hk', t: 'radio', o: [['', 'Żywy domek'], ['pulse', 'Puls domu'], ['ribbon', 'Wstęga']], ind: true, show: (p) => p.bh !== false},
    {k: 'bc', t: 'bool', l: 'Zegar z powitaniem i datą', d: true}, {k: 'bw', t: 'bool', l: 'Pogoda z prognozą', d: true},
    {k: 'we', t: 'ent', l: 'Encja pogody', re: /^weather\./, e: 'domyślna (z ustawień dashboardu)', ind: true, show: (p) => p.bw !== false},
    {t: 'note', sub: 'Temperatura, wilgotność, stan i prognoza godzinowa na banerze z tej encji.', ind: true, show: (p) => p.bw !== false},
    {k: 'te', t: 'ent', l: 'Czujnik temperatury', re: /^sensor\./, f: (o) => o.attributes.device_class === 'temperature', e: 'z encji pogody / domyślny', ind: true, show: (p) => p.bw !== false},
    {k: 'he', t: 'ent', l: 'Czujnik wilgotności', re: /^sensor\./, f: (o) => o.attributes.device_class === 'humidity', e: 'z encji pogody / domyślny', ind: true, show: (p) => p.bw !== false},
    {k: 'bt', t: 'bool', l: 'Przełącznik jasny / ciemny (Zima: opady śniegu)', d: true}, {k: 'bs', t: 'bool', l: 'Przycisk ludka z łopatą (Zima) / Mikołaja (Święta)'}],
  rooms: [{k: 'n', t: 'text', l: 'Nagłówek (opcjonalnie)', ph: 'np. Pokoje'}, {k: 'sty', t: 'sel', l: 'Wygląd pokoi', o: [['c', 'Klasyczny'], ['m', 'Nowoczesny']], e: 'Kafelkowy'},
    {k: 'bgp', t: 'sel', l: 'Zdjęcie pokoju w tle', o: [['1', 'delikatne'], ['2', 'wyraźne']], e: 'wyłączone'},
    {t: 'row', r: [{k: 'mw', t: 'num', int: true, l: 'Szerokość pokoju (px)', d: 170, min: 120, max: 400}, {k: 'mh', t: 'num', int: true, l: 'Wysokość pokoju (px)', d: 116, min: 70, max: 300}]},
    {k: 'hide', t: 'list', inv: true, l: 'Pokoje', o: (C) => C.c._roomsL().map((r) => [r.id, r.name])},
    {k: 'show', t: 'list', l: 'Co widać na pokojach', d: ['t', 'h', 'lux', 'occ', 'light', 'art'], o: [['t', 'Temperatura'], ['h', 'Wilgotność'], ['lux', 'Jasność (lx)'], ['occ', 'Obecność'], ['light', 'Światła (przełączniki)'], ['clim', 'Klimat (termostat)'], ['media', 'Media (co gra, pauza)'], ['cover', 'Zasłony'], ['art', 'Ikona pokoju']], show: (p) => !(p.sty === 'c' || p.sty === 'm')},
    {t: 'note', sub: 'Wszystkie pokoje w jednej siatce – liczba kolumn dopasowuje się do szerokości kafelka. Dotknięcie pokoju otwiera jego widok.'}],
  logo: [{k: 'tx', t: 'text', l: 'Napis', ph: 'Aurora One'}, {k: 'sub', t: 'text', l: 'Podpis pod napisem (opcjonalnie)', ph: 'np. Dom Kowalskich'},
    {k: 'an', t: 'sel', l: 'Animacja', d: 'aurora', o: [['aurora', 'Zorza – płynący gradient'], ['glow', 'Poświata – pulsujące światło'], ['wave', 'Fala – litery falują'], ['type', 'Pisanie – napis pisze się i znika'], ['float', 'Unoszenie – lekkie kołysanie'], ['breath', 'Oddech – delikatne powiększanie'], ['none', 'bez animacji']]},
    {k: 'col', t: 'sel', l: 'Kolor napisu', o: [['w', 'biały'], ['a', 'akcent motywu'], ['c', 'własny kolor']], e: 'gradient zorzy'}, {k: 'colc', t: 'color', dv: '#7aa8ff', show: (p) => p.col === 'c'},
    {k: 'al', t: 'sel', l: 'Wyrównanie', o: [['l', 'do lewej']], e: 'do środka'}, {k: 'ic', t: 'icon', l: 'Ikona (opcjonalnie)', ph: 'bez ikony'},
    {t: 'note', sub: 'Napis dopasowuje się do rozmiaru kafelka. Animacje są lekkie (CSS); w trybie lekkim i przy ograniczonym ruchu w systemie są wyłączone. Kafelek pasuje na ekran główny i na wygaszacz.'}],
  text: [{k: 'txt', t: 'area', l: 'Treść', ph: '# Nagłówek\nZwykły tekst, **pogrubienie**\nTemperatura: [[sensor.temperatura]]'}, {t: 'note', sub: '# nagłówek, ## podtytuł, **pogrubienie**, [[encja]] wstawia jej stan.'}],
  room: [{t: 'blk', b: 'room', ks: ['bgp', 'ex', 'exi', 'mon', 'n', 'r', 'ric', 'show', 'sty', 'sv', 'tap', 'wfree', 'wic']}],
  rpanel: [{t: 'blk', b: 'rpanel', ks: ['alt', 'e1', 'nm', 'r', 's', 'es']}],
  lightgrid: [{t: 'blk', b: 'lightgrid', ks: ['e', 'exi', 'exn', 'n', 'lay']}],
  scenes: [{t: 'blk', b: 'scenes', ks: ['cf', 'e', 'exi', 'exn', 'n']}],
  now: [{k: 'auto', t: 'bool', l: 'Dobieraj automatycznie', d: true}, {t: 'note', sub: 'Włączone: kafelki zmieniają się wg pory dnia, obecności i tego, co dzieje się w domu. Wyłączone: stały zestaw. Na pojedynczym urządzeniu wyłączysz to w Ustawienia → Wygląd.'},
    {k: 'cnt', t: 'sel', l: 'Najwyżej kafelków naraz', o: [1, 2, 4].map((x) => [String(x), String(x)]), num: true, e: 'domyślnie (3)'}, {k: 'hide', t: 'list', inv: true, l: 'Co może się pojawiać', o: () => Object.keys(AO_NOW_K).map((k) => [k, AO_NOW_K[k]]), hmax: 260},
    {k: 'away', t: 'bool', l: 'Osobny zestaw, gdy nikogo nie ma w domu', d: true, show: (p) => p.auto !== false}, {k: 'hm', t: 'num', l: 'Poranek od godziny', ph: '6', show: (p) => p.auto !== false}, {k: 'hd', t: 'num', l: 'Dzień od godziny', ph: '9', show: (p) => p.auto !== false}, {k: 'he', t: 'num', l: 'Wieczór od godziny', ph: '16', show: (p) => p.auto !== false}, {k: 'hn', t: 'num', l: 'Noc od godziny', ph: '22', show: (p) => p.auto !== false},
    {k: 'cam', t: 'ent', l: 'Kamera', re: /^camera\./, e: 'pierwsza widoczna'}, {k: 'td', t: 'ent', l: 'Lista zadań', re: /^todo\./, e: 'pierwsza widoczna'}, {k: 'head', t: 'bool', l: 'Nagłówek z porą i przypinaniem', d: true}, AO_TS_NAME],
  sport: [{k: 'cnt', t: 'sel', l: 'Liczba meczów', o: [3, 4, 5, 6, 8, 10].map((x) => [String(x), String(x)]), num: true, e: 'domyślnie (5)'}], nba: [{k: 'cnt', t: 'sel', l: 'Liczba meczów', o: [3, 4, 5, 6, 8, 10].map((x) => [String(x), String(x)]), num: true, e: 'domyślnie (5)'}],
  clockhouse: [], energy: [], fuel: [], house: [], school: [],   /* bez opcji tresci: polozenie, rozmiar, styl, akcje, widocznosc */
};
const AO_TS_CHK = {   /* reguly miedzy polami */
  gauge: (p) => (p.min != null && p.min !== '' && p.max != null && p.max !== '' && +p.min >= +p.max ? ['Minimum musi być mniejsze od maksimum'] : []),
};
function aoTsOn(v) { return Array.isArray(v) && v.length ? v : null; }   /* zaznaczone pozycje listy albo null (= domyslne) */
function aoTs1(v) { return Array.isArray(v) ? v[0] : v; }
function aoTsL(f, p) { return typeof f.l === 'function' ? f.l(p || {}) : f.l; }
function aoTsFields(t) { const out = []; (AO_TS[t] || []).forEach((f) => { if (f.t === 'row') out.push(...f.r); else out.push(f); }); return out; }
function aoTsDef(t) { const o = {}; aoTsFields(t).forEach((f) => { if (f.k && f.d !== undefined) o[f.k] = f.d; }); return o; }   /* wartosci domyslne kafelka */
function aoTsV(t, p, k) { const v = (p || {})[k]; if (v !== undefined && v !== null && v !== '') return v; const f = aoTsFields(t).find((x) => x.k === k); return f ? f.d : undefined; }   /* wartosc albo domyslna */
function aoTsParse(f, x) {   /* wartosc pola z formularza -> do zapisu (domyslna = brak klucza) */
  let v; if (f.t === 'bool' && f.val !== undefined) return x.checked ? f.val : undefined; if (f.t === 'bool') v = !!x.checked; else if (f.t === 'sel' || f.t === 'ent' || f.t === 'radio') v = x.value ? (f.num ? +x.value : x.value) : undefined; else v = String(x.value || '').trim() || undefined; if (v !== undefined && f.int) { v = parseInt(v, 10); if (isNaN(v)) v = undefined; }
  if (v !== undefined && f.d !== undefined && String(v).toLowerCase() === String(f.d).toLowerCase()) v = undefined; if (f.t === 'bool' && v === false && f.d === undefined) v = undefined; return v; }
function aoTsCheck(t, p, hass) {   /* ostrzezenia: brak wymaganego pola, nieistniejaca encja, zla domena, liczba */
  const st = (hass && hass.states) || {}, W = []; p = p || {};
  aoTsFields(t).forEach((f) => { if (!f.k || (f.show && !f.show(p))) return; const l = aoTsL(f, p); if (f.t === 'list') { if (f.re && Array.isArray(p[f.k])) p[f.k].forEach((e) => { if (!st[e]) W.push(`${l}: encja ${e} nie istnieje`); }); return; } const v = f.t === 'ent' ? aoTs1(p[f.k]) : p[f.k], has = v !== undefined && v !== null && v !== '';
    if (!has) { if (f.req) W.push(`Uzupełnij: ${l}`); return; }
    if (f.t === 'ent' || f.t === 'entx') { if (!st[v]) W.push(`${l}: encja ${v} nie istnieje`); else if (f.re && !f.re.test(v)) W.push(`${l}: encja ${v} ma nieodpowiedni typ`); else if (f.num && isNaN(parseFloat(st[v].state)) && !['unavailable', 'unknown'].includes(st[v].state)) W.push(`${l}: ${v} nie podaje liczby`); }
    if (f.t === 'num') { const n = parseFloat(String(v).replace(',', '.')); if (isNaN(n)) W.push(`${l}: to nie jest liczba`); else if ((f.min != null && n < f.min) || (f.max != null && n > f.max)) W.push(`${l}: poza zakresem ${f.min}–${f.max}`); } });
  return W.concat(AO_TS_CHK[t] ? AO_TS_CHK[t](p) : []); }
function aoTsHtml(t, p, C) {   /* pola panelu (C: {h, fn, ents, esc}) */
  p = p || {}; const one = (f) => { if (f.show && !f.show(p)) return ''; if (f.ind) { const g = Object.assign({}, f, {ind: false}), x = one(g); return x ? `<div style="margin-left:14px">${x}</div>` : ''; } const v = p[f.k], L0 = aoTsL(f, p), lb = L0 ? `<label class="f">${esc(L0)}</label>` : '';
    if (f.t === 'note') return `<div class="sub" style="margin-top:6px">${esc(f.sub)}</div>`;
    if (f.t === 'html') return f.h(C, p);
    if (f.t === 'blk') return C.blk && C.blk[f.b] ? C.blk[f.b](f.of ? f.of(C, p) : p) : '';   /* bloki edytora: kolejnosc, nazwy i ikony encji */
    if (f.t === 'list') { const O = f.re ? C.ents(f.re, f.f).filter((e) => !/browser_mod/i.test(e)).map((e) => [e, C.fn(e)]) : (typeof f.o === 'function' ? f.o(C, p) : f.o), on = Array.isArray(v) ? v.map(String) : (f.d || []).map(String);
      if (!O.length) return f.none ? (f.re ? lb : '') + `<div class="sub">${esc(f.none)}</div>` : '';
      const it = O.map((o) => `<label class="c"><input type="checkbox" data-tsl="${f.k}" data-v="${esc(String(o[0]))}"${(on.indexOf(String(o[0])) >= 0) !== !!f.inv ? ' checked' : ''}>${esc(o[1])}${f.id ? `<small>${esc(String(o[0]))}</small>` : ''}</label>`).join('');
      return lb + (f.hmax ? `<div style="max-height:${f.hmax}px;overflow:auto">${it}</div>` : it); }
    if (f.t === 'icon') { const cur = typeof v === 'string' && v ? v : ''; return lb + `<div class="row" style="gap:8px;align-items:center"><button class="s" data-icpk1 data-tsi="${f.k}">${C.ic ? C.ic(cur || f.d0 || 'mdi:shape-outline') : ''}${esc('Wybierz ikonę')}</button><span class="sub" style="flex:1;min-width:0">${esc(cur || f.ph || '')}</span>${cur ? `<button class="s" data-tsx0="${f.k}" title="${esc('Przywróć')}">↺</button>` : ''}</div>`; }
    if (f.t === 'row') return `<div class="row" style="gap:6px">${f.r.map((g) => `<div style="flex:1;min-width:0">${one(g)}</div>`).join('')}</div>`;
    if (f.t === 'bool') return `<label class="c"><input type="checkbox" data-tsk="${f.k}"${(f.val !== undefined ? v === f.val : (v === undefined ? !!f.d : !!v)) ? ' checked' : ''}>${esc(L0)}</label>`;
    if (f.t === 'sel' || f.t === 'ent') { const O = f.t === 'ent' ? C.ents(f.re, f.f).filter((e) => !/browser_mod/i.test(e)).map((e) => [e, C.fn(e) + (f.dom ? ' · ' + e.split('.')[0] : '')]) : (typeof f.o === 'function' ? f.o(C, p) : f.o), v1 = aoTs1(v), cur = v1 === undefined || v1 === null ? (f.e === undefined && f.d !== undefined ? String(f.d) : '') : String(v1), E0 = typeof f.e === 'function' ? f.e(p) : f.e;
      const O2 = cur && !O.some((o) => String(o[0]) === cur) ? O.concat([[cur, cur + ' (teraz brak)']]) : O;
      return lb + `<select data-tsk="${f.k}">${E0 !== undefined ? `<option value="">${esc(E0)}</option>` : ''}${O2.map((o) => `<option value="${esc(String(o[0]))}"${String(o[0]) === cur ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`; }
    if (f.t === 'entx') { const id = 'tsl_' + f.k; return lb + `<input type="text" list="${id}" data-tsk="${f.k}" value="${esc(v || '')}" placeholder="${esc(f.ph || '')}"><datalist id="${id}">${C.ents(f.re, f.f).filter((e) => !/browser_mod/i.test(e) && (!f.num || !isNaN(parseFloat(C.h.states[e].state)))).map((e) => `<option value="${esc(e)}">${esc(C.fn(e))}</option>`).join('')}</datalist>`; }
    if (f.t === 'color') return lb + `<input type="color" data-tsk="${f.k}" value="${esc(/^#[0-9a-f]{6}$/i.test(v || '') ? v : (f.d || f.dv || '#6ea8ff'))}" style="width:100%;height:38px">`;
    if (f.t === 'radio') { const cur = v == null ? '' : String(v); return lb + `<div class="row" style="gap:12px;flex-wrap:wrap;margin:0 0 6px">${f.o.map((o) => `<label class="c" style="padding:2px 0"><input type="radio" name="tsr_${f.k}" data-tsk="${f.k}" value="${esc(String(o[0]))}"${String(o[0]) === cur ? ' checked' : ''}>${esc(o[1])}</label>`).join('')}</div>`; }
    if (f.t === 'area') return lb + `<textarea data-tsk="${f.k}" rows="${f.rows || 6}" placeholder="${esc(f.ph || '')}">${esc(v || '')}</textarea>`;
    return lb + `<input type="text" data-tsk="${f.k}" value="${esc(v != null ? v : '')}" placeholder="${esc((typeof f.ph === 'function' ? f.ph(C, p) : f.ph) || (f.d !== undefined ? String(f.d) : ''))}"${f.t === 'num' ? (f.int ? ` inputmode="numeric"${f.min != null ? ` data-min="${f.min}"` : ''}` : ' inputmode="decimal"') : ''}>`; };
  const W = aoTsCheck(t, p, C.h);
  if (!(AO_TS[t] || []).length) return `<div class="sub">${esc('Ten kafelek nie ma ustawień – możesz zmienić jego położenie i rozmiar.')}</div>`;
  return (W.length ? `<div class="aots-w">${W.map((x) => `<div>⚠ ${esc(x)}</div>`).join('')}</div>` : '') + (AO_TS[t] || []).map(one).join(''); }

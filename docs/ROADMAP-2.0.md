# Aurora One 2.0 – plan

Cel: szybsza, lżejsza i łatwiejsza w konfiguracji Aurora One – trwały fundament, na którym nowe funkcje dokłada się bez łatania starych mechanizmów.

**Zasady wydań**

- Każdy etap to osobna seria wydań testowych `2.0.0-beta.N`.
- Prace nad 2.0 toczą się na gałęzi `v2`; `main` dostaje do premiery 2.0 tylko poprawki błędów (seria 1.x).
- 2.0 stabilna wychodzi, gdy wszystkie etapy przejdą testy i wersja kandydująca (rc) co najmniej tydzień działa bez zgłoszeń.

## Etap 0 – przygotowanie (bez wydania)

- Gałąź `v2`.
- Mapa obecnego kodu: co jest używane, co jest spadkiem po Pulse (stare ekrany, `AO_LEG`, układ Kafelki, specjalne przypadki motywów), co do wycięcia – `docs/v2/CODEMAP.md` (generuje `tools/codemap.py`).
- Testy jako siatka bezpieczeństwa: test dymny (`tools/smoke`) rozszerzony o wszystkie widoki i okna; galeria i audyt czytelności (jasny i ciemny) z porównaniem zrzutów przed i po.
- Pomiar wydajności na słabszym tablecie: czas pierwszego wyświetlenia, otwarcia widoku, pamięć – `docs/v2/PERF-BASELINE.md` (generuje `tools/perf.py`).

## Etap 1 – fundament karty (beta.1–3)

Cel: karta dzielona na części, wyraźnie szybsza na słabszych tabletach.

- Podział jednego pliku (~1,5 MB) na moduły: rdzeń (siatka, kafelki ekranu głównego, dock, nagłówek), widoki doczytywane przy pierwszym otwarciu, edytor tylko przy edycji, motywy, tłumaczenia.
- Rysowanie tylko tego, co się zmieniło: kafelek wie, od których encji zależy, i odświeża się wyłącznie przy ich zmianie.
- Długie listy (Porządki, Baterie, Historia, Automatyzacje, Radio) rysują tylko widoczną część.
- Usunięcie spadku po Pulse: stary ekran, układ Kafelki, nieużywane style, obejścia.

Warunek zakończenia: otwarcie widoku co najmniej 2× szybsze niż w 1.0.x; test dymny, galeria i audyt bez różnic.

## Etap 2 – konfiguracja w integracji (beta.4–6)

Cel: jedno miejsce na ustawienia, bez ręcznego YAML.

- Wszystkie ustawienia (pokoje, czujniki zewnętrzne, pralka, alarm, blokady, Guard, paliwo, energia) w integracji Aurora One – w pamięci HA, edycja w edytorze dashboardu i w „Urządzenia i usługi → Aurora One → Konfiguruj”.
- Automatyczne przeniesienie z 1.x przy pierwszym uruchomieniu (konfiguracja z dashboardu i danych systemowych), z kopią i raportem.
- Jedno API WebSocket integracji dla karty: konfiguracja, harmonogramy, kopie układów, alarm.
- Kopie zapasowe całej konfiguracji (nie tylko układu) z przywracaniem.

Warunek zakończenia: istniejące dashboardy działają po migracji identycznie; w YAML dashboardu zostaje tylko `type`.

## Etap 3 – start bez konfiguracji (beta.7–8)

Cel: nowy użytkownik ma działający dashboard w minutę.

- Pokoje i piętra z obszarów i pięter HA: nazwa, ikona, czujniki temperatury, wilgotności i natężenia światła, światła, rolety, multimedia, klimat, ruch, okna i drzwi. Ręczna konfiguracja pokoju to tylko nadpisanie.
- Kreator pierwszego uruchomienia: motyw → które obszary to pokoje → urządzenia (tablet / telefon) → gotowy układ do poprawienia.
- Panel pokoju jako domyślny widok pokoju.

Warunek zakończenia: na czystym HA kreator tworzy pełny dashboard bez otwierania YAML.

## Etap 4 – silnik motywów (beta.9–10)

Cel: koniec ręcznych poprawek trybu jasnego.

- Kolory jako tokeny (tło karty, tekst, tekst pomocniczy, obramowanie, akcent, kolory stanu: ok / uwaga / alarm / info); każdy motyw definiuje je dla trybu jasnego i ciemnego.
- Kafelki używają wyłącznie tokenów – znikają kolory wpisane na sztywno i mechanizmy przekolorowania.
- Studio, Material You, Zima i Święta przepisane na tokeny; własny motyw z eksportem i importem.

Warunek zakończenia: audyt kontrastu przechodzi w każdym motywie i trybie.

Stan: wykonany. Tokeny w `src/theme.js` (motywy, akcenty Studio, zestawy Pulse, Material You, własny motyw); audyt `tools/contrast.mjs` – 480 par, 0 poniżej progu; tryb jasny Studio i Material You sprawdzony na tablecie (`tools/light_audit.py`). Decyzja: Pulse, Zima i Święta zostają motywami ciemnymi (bez trybu jasnego); własny motyw w wersji prostej (baza + akcent, tło, kafelek).

## Etap 5 – zdrowie systemu (beta.11–12)

Cel: jedno miejsce z informacją, co w domu wymaga uwagi.

- Porządki rozwinięte w „Zdrowie systemu”: niedziałające encje, baterie poniżej progu, urządzenia offline dłużej niż X godzin, integracje z błędem, aktualizacje, wiek ostatniej kopii zapasowej, miejsce na dysku, naprawy HA.
- Liczba problemów w dzwonku nagłówka i na ekranie głównym; akcje (usuń / wyłącz, kopia teraz, przejście do aktualizacji i integracji).

Stan: wykonany. `src/health.js` (zakładka Przegląd w widoku Zdrowie systemu, sprawy kategorii SYSTEM w powiadomieniach); test `cfg.mjs` nr 18; sprawdzone na danych z prawdziwej instalacji (zrzut WebSocket). Progi: `batLow` (domyślnie 20%), `offH` (domyślnie 24 godz.), kategoria wyłączana przez `checks.system`.

## Etap 6 – jeden edytor (beta.13–14)

Cel: ta sama obsługa wszędzie.

- Wspólny edytor dla ekranu głównego, widoków, szablonu pokoju, pokoi i wygaszacza.
- Edycja na miejscu jako domyślna także na tablecie; ramka z podglądem dla komputera.
- Opcje kafelków opisane schematem (panel, wartości domyślne, tłumaczenia, walidacja z jednej definicji).

Warunek zakończenia: każdy kafelek da się w pełni ustawić bez YAML na telefonie, tablecie i komputerze.

Stan (w toku): jeden silnik edycji (`_stEd`) dla ekranu głównego, widoków, szablonu pokoju, pokoi i wygaszacza – dawne edytory usunięte; na miejscu domyślnie na ekranach dotykowych (tablet: panel z prawej), ramka na komputerze, przełącznik w nagłówku; schemat opcji `src/tiles.js` (wszystkie kafelki: pola, listy, bloki edytora; w `_aoePanel` nie ma już gałęzi na typ kafelka), audyt `tools/optaudit.py` (opcje czytane przez kafelek, a nieustawiane w panelu).

## Etap 7 – jakość i wydanie (rc.1 → 2.0.0)

- Pełne tłumaczenie angielskie, README z galerią każdego kafelka.
- Dokumentacja migracji z 1.x (co się zmienia, jak wrócić).
- Wydanie kandydujące na tydzień, potem 2.0.0.

## Po 2.0 (2.x)

- **2.1 – profile użytkowników:** własne układy i uprawnienia dla domowników; tryb dziecka powiązany z Aurora Guard.
- **2.2 – plan domu:** piętra z HA, rzut pokoi z kolorami stanu, dotknięcie otwiera Panel pokoju.
- **2.3 – powiadomienia 2.0:** powiadomienia i naprawy HA, wyciszanie na czas, powiadomienia z akcjami na telefon.
- **2.4 – harmonogramy i tryby w integracji:** sceny, ogrzewanie, tryby domu (Noc, Wyjazd, Goście) bez otwartego dashboardu.

## Ryzyka

| Ryzyko | Zabezpieczenie |
|---|---|
| Migracja zgubi część ustawień | Kopia przed migracją, raport „co przeniesiono”, powrót do 1.x |
| Podział na moduły zepsuje coś, czego testy nie łapią | Porównanie zrzutów galerii przed i po; każda beta testowana przed kolejnym etapem |
| Przerwa w nowościach dla 1.x | Poprawki 1.x na `main` przez cały czas prac |
| Zbyt duży zakres | Etapy 4–6 mogą przejść do 2.1; minimum 2.0 = etapy 1–3 i 5 |

## Postęp

- [x] Etap 0 – przygotowanie (2026-12-20: gałąź v2, `tools/codemap.py`, `tools/perf.py` + punkt wyjścia, test dymny z widokami i oknami, `tools/visdiff.py` + wzorzec galerii; opis w `docs/v2/README.md`)
- [x] Etap 1 – fundament karty (2026-12-21: lekkie ikony, kafelki bez container queries, pomijanie zbędnych przerysowań, porządki w stylach; ekran główny −30…37%, widoki bez zmian, wygląd identyczny; podział na moduły odłożony – zysk ~20 ms; wyniki w `docs/v2/PERF-BASELINE.md`)
- [x] Etap 2 – konfiguracja w integracji (2026-12-21: magazyn i API WebSocket, przeniesienie z YAML, Ustawienia domu w karcie, Wyczyść YAML, Konfiguruj w integracji, kopie i eksport/import całej konfiguracji w panelu; testy na żywo OK)
- [x] Etap 3 – start bez konfiguracji (2026-12-21: pokoje z obszarów na bieżąco, piętra, „Gotowe od razu”, dashboard z obszarów dla użytkownika bez uprawnień, kreator zapisuje tylko zmiany, Panel pokoju domyślnie; test na żywo na nowym dashboardzie – 9 pokoi z obszarów)
- [x] Etap 4 – silnik motywów (2026-12-21: tabela tokenów, tryb jasny bez przekolorowania w locie, akcenty Studio, motyw Własny z kontrolą kontrastu)
- [x] Etap 5 – zdrowie systemu (2026-12-21: zakładka Przegląd – kopie, naprawy, integracje, aktualizacje, dysk, baterie, urządzenia offline; uwagi na ekranie głównym)
- [x] Etap 6 – jeden edytor (2026-12-21: jeden silnik, edycja na miejscu na dotyku, schemat opcji wszystkich kafelków `src/tiles.js`, 0 opcji tylko w YAML)
- [ ] Etap 7 – wydanie 2.0 (w toku: rc.1 wydane 2026-12-22; zrobione: tłumaczenie – `tools/i18ncheck.py` i `AO_LANG=en node smoke.mjs`, migracja – docs/MIGRACJA-2.0.md, galeria angielska, test na żywo; dalej: testy rc, 2.0.0)

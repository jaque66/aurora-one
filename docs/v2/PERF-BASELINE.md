# Pomiary wydajności (etap 0 planu 2.0)

Tablet testowy (słabszy), przeglądarka kiosku. Mediana z kilku przebiegów; `tools/perf.py`.

| Data | Wersja | Urządzenie | Etykieta | Karta (pobranie / rozmiar / po rozpakowaniu) | LCP | Ekran główny – narysowanie | Aktualizacja stanów | Widoki: pogoda, multimedia, klimat, ustawienia, radio, pokój | Pamięć JS | Elementów DOM |
|---|---|---|---|---|---:|---:|---:|---|---:|---:|
| 2026-12-20 | 1.0.4-18e0cdfc | tablet | 1.0.4 – punkt wyjścia | 122 ms / 1520 KB / 1520 KB | 552 ms | 869 ms | 2.1 ms | 454 ms / 310 ms / 226 ms / 261 ms / 292 ms / 688 ms | 133 MB | 726 |
| 2026-12-20 | 1.0.4-18e0cdfc | phone | 1.0.4 – punkt wyjścia | 289 ms / 1520 KB / 1520 KB | 472 ms | 619 ms | 2 ms | 372 ms / 342 ms / 320 ms / 274 ms / 204 ms / 470 ms | 133 MB | 544 |
| 2026-12-21 | 1.0.4 | tablet | demo – 1.0.4 | 462 ms / 1520 KB / 1520 KB | 3416 ms | 378 ms | 0.3 ms | 349 ms / 323 ms / 210 ms / 307 ms / 134 ms / 230 ms | 93 MB | 877 |
| 2026-12-21 | 2.0.0-dev | tablet | demo – v2: bez dawnego ekranu w rysowaniu | 444 ms / 1505 KB / 1505 KB | 2572 ms | 400 ms | 0.3 ms | 293 ms / 353 ms / 250 ms / 301 ms / 212 ms / 298 ms | 93 MB | 877 |
| 2026-12-21 | 2.0.0-dev | tablet | demo – v2: lekkie ikony | 371 ms / 1508 KB / 1508 KB | 2580 ms | 386 ms | 0.2 ms | 345 ms / 380 ms / 224 ms / 275 ms / 170 ms / 261 ms | 111 MB | 877 |
| 2026-12-21 | 2.0.0-dev | tablet | demo – v2: lekkie ikony (pamięć kształtów) | 487 ms / 1508 KB / 1508 KB | 3088 ms | 427 ms | 0.3 ms | 378 ms / 291 ms / 240 ms / 506 ms / 201 ms / 262 ms | 111 MB | 877 |
| 2026-12-21 | 2.0.0-dev | tablet | demo – v2: lekkie ikony (kształty z dashboardu) | 438 ms / 1508 KB / 1508 KB | 2956 ms | 379 ms | 0.2 ms | 321 ms / 379 ms / 391 ms / 313 ms / 223 ms / 278 ms | 111 MB | 1029 |

## Notatki z pomiarów (etap 1)

- **2026-12-21 – kompresja:** serwer wysyła kartę w gzip (426 KB z 1520 KB); „1520 KB” w wynikach to rozmiar z pamięci podręcznej przeglądarki. Kosztem jest parsowanie, nie przesyłanie.
- **2026-12-21 – profil ekranu głównego (dashboard, tablet, 1.0.4):** JS 159 ms, styl + układ 317 ms, do klatki 868 ms; 3192 reguły CSS, z czego na ekranie głównym pasuje 452 (15%). Efekty graficzne niewielkie (tryb oszczędny): 0 rozmyć, 21 cieni.
- **2026-12-21 – usunięcie rysowania dawnego ekranu Pulse:** bez mierzalnej zmiany (demo 378 → 400 ms, w granicach szumu) – nie był wąskim gardłem.
- **2026-12-21 – ikony:** 100 × `ha-icon` = 351–424 ms do klatki, 100 × SVG ze ścieżką = 123–197 ms. Ten sam HTML ekranu głównego na prawdziwym dashboardzie: tablet 599–724 → 405–542 ms (≈ −28%), telefon 421–472 → 263–292 ms (≈ −40%). Demo (`/local/ao-demo`) nie pokazuje tej różnicy – ma zastępczą, tanią `ha-icon` i atrapę `localStorage`.
- **2026-12-21 – reguły CSS:** usunięcie wszystkich 2045 nieużytych reguł (64%) daje tylko ≈ −10% (tablet: styl+układ 310 → 281 ms) – liczba reguł nie jest głównym kosztem; style na żądanie odłożone.
- **2026-12-21 – container queries:** każdy kafelek był kontenerem rozmiaru (362 jednostki `cq*`, 40 warunków `@container`). Wyłączenie kontenerów: styl+układ 315 → 168 ms. Zastąpienie zmiennymi i klasami rozmiaru ustawianymi przez kartę (`tools/cqconv.py`, `AO_CQ`, `--icqw` → `--cqw` dla zawartości, `cqc-N` / `cqf-N`), ten sam ekran wstawiony od nowa: tablet styl+układ 301–326 → 184 ms (≈ −40%), do klatki 597–697 → 518 ms; telefon 172–185 → 138 ms (≈ −22%), 456–496 → 417 ms. Wygląd: 0 zmienionych elementów na ekranie głównym obu dashboardów i w 5 widokach (tablet i telefon), galeria 40 kafelków bez różnic.
- **2026-12-21 – parsowanie pliku karty:** kompilacja całości ≈ 286 ms, bez edytora / kreatora / panelu ≈ 263 ms → podział pliku na moduły daje ~20 ms przy pierwszym wczytaniu; odłożony.
- **2026-12-21 – przerysowania przy zmianach stanów:** w spoczynku ekran główny przerysowywał się co ~2,3 s (≈ 80 ms JS), a zmieniał się raz na kilkanaście. Rysowanie zapisuje przeczytane encje (≈ 160 z 2020), aktualizacja z HA bez zmiany żadnej z nich pomija przerysowanie (co 30 s i tak pełne). Na dashboardzie: 7 z 8 przerysowań pominiętych (≈ 610 z 705 ms).
| 2026-12-21 | 2.0.0-dev-54be6fc9 | tablet | 2.0.0-dev – na żywo (ikony, bez cq, pomijanie) | 175 ms / 1506 KB / 1506 KB | 856 ms | 728 ms | 2.1 ms | 739 ms / 385 ms / 297 ms / 344 ms / 272 ms / 589 ms | 215 MB | 829 |
| 2026-12-21 | 2.0.0-dev-54be6fc9 | phone | 2.0.0-dev – na żywo | 64 ms / 1506 KB / 1506 KB | 716 ms | 489 ms | 2.2 ms | 644 ms / 275 ms / 216 ms / 270 ms / 214 ms / 574 ms | 215 MB | 657 |
| 2026-12-21 | 2.0.0-dev | tablet | 2.0.0-dev (podmiana) – bez odczytu układu w rysowaniu | 565 ms / 1520 KB / 1520 KB | 696 ms | 708 ms | 2.2 ms | 637 ms / 288 ms / 297 ms / 303 ms / 265 ms / 504 ms | 215 MB | 845 |
| 2026-12-21 | 2.0.0-dev | tablet | 2.0.0-dev (podmiana) – poprawki po teście na żywo | 254 ms / 1520 KB / 1520 KB | 580 ms | 678 ms | 2.2 ms | 598 ms / 363 ms / 280 ms / 359 ms / 338 ms / 633 ms | 242 MB | 845 |
| 2026-12-21 | 2.0.0-dev | phone | 2.0.0-dev (podmiana) – poprawki po teście na żywo | 809 ms / 1520 KB / 1520 KB | 536 ms | 712 ms | 2.5 ms | 559 ms / 429 ms / 255 ms / 366 ms / 279 ms / 601 ms | 242 MB | 654 |
| 2026-12-21 | 1.0.4 | tablet | 1.0.4 (podmiana – punkt odniesienia dla trybu podmiany) | 285 ms / 1520 KB / 1520 KB | 560 ms | 1010 ms | 2 ms | 534 ms / 430 ms / 260 ms / 433 ms / 214 ms / 546 ms | 242 MB | 661 |
| 2026-12-21 | 1.0.4 | phone | 1.0.4 (podmiana) | 701 ms / 1520 KB / 1520 KB | 560 ms | 701 ms | 2.3 ms | 439 ms / 473 ms / 278 ms / 335 ms / 234 ms / 640 ms | 242 MB | 507 |
- **2026-12-21 – test na żywo (v2 wgrana do HA, potem przywrócona 1.0.4):** ekran główny tablet 869 → 728 ms, styl+układ 317 → 200 ms, ale JS rysowania 159 → 256 ms, Pogoda 454 → 739 ms, LCP 552 → 856 ms. Przyczyny i poprawki: (1) odczyt układu (`getBoundingClientRect`) w trakcie rysowania siatki – rozmiar kratki z pomiarów `ResizeObserver`; (2) `ResizeObserver` na sekcjach widoków (wysokość wg treści) wymuszał drugie układanie (~200 ms) – sekcje nieobserwowane (zawartość nie używa wymiarów kafelka, 0 różnic w 6 widokach); (3) `ao-i` odwzorowuje obecną `ha-icon` (host bez `display`, wewnątrz `inline` + `middle`) – wcześniej ikony w blokach były niższe (16 zamiast 22 px).
- **2026-12-21 – tryb podmiany (`tools/devbuild.py` + `AO_DEV=1`):** karta testowa `aurora-one-card-dev` wczytywana tylko na stronie pomiaru. Uwaga: odłączona stara karta nadal działa w tle – wyniki porównywać tylko z 1.0.4 zmierzoną tym samym trybem. Mediana z 3: tablet ekran główny 1010 → 678 ms (−33%), telefon 701 → 712 ms; widoki bez wyraźnej zmiany (Pogoda: mediana 478 → 522 ms, rozrzut 403–764).
| 2026-12-21 | 2.0.0-dev-a9a2ec17 | tablet | 2.0.0-dev – drugi test na żywo | 516 ms / 1506 KB / 1506 KB | 852 ms | 642 ms | 2.5 ms | 425 ms / 342 ms / 236 ms / 383 ms / 395 ms / 524 ms | 257 MB | 845 |
| 2026-12-21 | 2.0.0-dev-a9a2ec17 | phone | 2.0.0-dev – drugi test na żywo | 466 ms / 1506 KB / 1506 KB | 696 ms | 467 ms | 2.4 ms | 438 ms / 283 ms / 206 ms / 297 ms / 227 ms / 540 ms | 257 MB | 654 |
| 2026-12-21 | 2.0.0-dev-a9a2ec17 | tablet | 1.0.4 – ponownie, te same warunki co drugi test na żywo | 488 ms / 1520 KB / 1520 KB | 704 ms | 1014 ms | 3 ms | 532 ms / 357 ms / 311 ms / 351 ms / 365 ms / 484 ms | 257 MB | 661 |
| 2026-12-21 | 2.0.0-dev-a9a2ec17 | phone | 1.0.4 – ponownie | 122 ms / 1520 KB / 1520 KB | 604 ms | 506 ms | 2.6 ms | 473 ms / 373 ms / 236 ms / 271 ms / 252 ms / 384 ms | 257 MB | 506 |
| 2026-12-21 | 2.0.0-dev-7602a5af | tablet | 2.0.0-dev – style przekształcone w kodzie (bez regex przy starcie) | 308 ms / 1508 KB / 1508 KB | 684 ms | 711 ms | 2.3 ms | 513 ms / 371 ms / 243 ms / 338 ms / 310 ms / 443 ms | 257 MB | 845 |
- **2026-12-21 – drugi test na żywo + 1.0.4 w tych samych warunkach (mediana z 3):** tablet ekran główny 1014 → 642 ms (−37%), telefon 506 → 467 ms (−8%); widoki ±10% (Pogoda 532 → 425, Klimat 311 → 236). Pamięć JS identyczna (257 MB, stała przez minutę – liczba obejmuje całą stronę, nie tylko kartę; 133 MB z punktu wyjścia to świeża karta przeglądarki). Pierwsze wyświetlenie było gorsze (704 → 852 ms) – przyczyna: przepisywanie 343 KB stylów wyrażeniem regularnym przy starcie; selektory przepisane w kodzie źródłowym → **684 ms** (na poziomie 1.0.4), ekran główny 711 ms.

## Podsumowanie etapu 1

| | 1.0.4 | 2.0 (etap 1) |
|---|---|---|
| Ekran główny – pełne narysowanie (tablet) | ≈ 1010 ms | ≈ 640–710 ms (−30…37%) |
| Styl + układ (tablet) | ≈ 317 ms | ≈ 162 ms |
| Przerysowania w spoczynku | co ~2,3 s | 7 z 8 pominiętych |
| Widoki | – | bez zmian (±10%) |
| Pierwsze wyświetlenie | ≈ 704 ms | ≈ 684 ms |
| Wygląd | – | 0 zmienionych elementów (ekran główny, 7 widoków, galeria 40 kafelków) |
- **2026-12-21 – test na żywo etapu 2 (v2 + restart HA, potem 1.0.4 + restart):** przeniesienie ustawień `/aurora-one-test` z YAML do integracji automatycznie przy pierwszym otwarciu (cfg identyczne z YAML obu kart, opcje: studio_calendars, studio_theme, tv); wygląd bez zmian; zmiana nazwy pokoju w integracji widoczna na Tab10 bez przeładowania; przywrócenie z kopii też na żywo. Po teście konfiguracja testowa usunięta z integracji (przy instalacji 2.0 ustawienia przeniosą się świeże), pamięć podręczna Tab10 wyczyszczona.
- **2026-12-21 – test na żywo etapu 2, część 2 (edytor, Wyczyść YAML, Konfiguruj, panel):** Ustawienia domu na Tab10 – zmiana nazwy pokoju w formularzu, zapis (wersja 2), na ekranie od razu po zamknięciu widoku; Wyczyść YAML – w kartach `/aurora-one-test` zostało samo `type` (i `mode: saver`), kopia zapisana, po pełnym przeładowaniu dashboard identyczny (ustawienia z integracji); Konfiguruj (prawdziwy przepływ opcji HA) – wybór dashboardu, menu, lista kopii, przywrócenie; panel – kopie układu i ustawień w jednym oknie. Sprzątanie: YAML `/aurora-one-test` przywrócony z kopii (identyczny), magazyn `aurora_one.config` usunięty po powrocie do 1.0.4 (przy instalacji 2.0 ustawienia przeniosą się świeże), pamięć podręczna Tab10 wyczyszczona.

- **2026-12-28 – pomiar na żywo (`tools/live.py home|sv|views|vprof|why`, bez ramki), 2.2.0-dev.27 → dev.31:** `_pRender` 364 → ≈ 95 ms (odczyty innerWidth / matchMedia wymuszały układ: pamięć `aoVw()`; dock liczony raz), przerysowanie po zmianie czujnika: 14 → 1–2 kafelki (rozmiar kratki pływał o ułamki piksela), otwarty widok: przerysowanie tylko po zmianie pokazanych encji lub co 5 s, ekran główny pod nim pomijany. Otwarcie widoku do klatki średnio 266 → 223 ms, zamknięcie 226 → 195 ms (reszta to styl, układ i malowanie w przeglądarce).

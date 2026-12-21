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

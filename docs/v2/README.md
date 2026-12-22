# Prace nad 2.0 – narzędzia

| Narzędzie | Do czego | Wynik |
|---|---|---|
| `python3 tools/codemap.py` | mapa kodu karty: klasy, metody, rozmiary, odwołania, kandydaci do usunięcia, ślady starego ekranu Pulse | `docs/v2/CODEMAP.md` |
| `python3 tools/perf.py [dashboard] [tablet\|phone] [n] [etykieta]` | pomiar wydajności na tablecie testowym (pobranie karty, LCP, rysowanie ekranu, widoki, aktualizacja stanów, pamięć) | dopisuje wiersz do `docs/v2/PERF-BASELINE.md` |
| `cd tools/smoke && node smoke.mjs` | test dymny: 46 typów kafelków + 22 widoki + 11 okien, tablet i telefon, encje zwykłe / niedostępne / nieistniejące (także w GitHub Actions) | kod wyjścia 1 przy błędzie |
| `python3 tools/visdiff.py snapshot` / `compare [próg%]` | porównanie zrzutów galerii (`tools/gallery.py`) przed i po zmianach; kafelki z animacją mają próg 12% | kod wyjścia 1 przy różnicy |

Na gałęzi `v2` `tools/build.py` buduje bez instalacji w Home Assistancie (wgranie świadomie: `--install`).

**Przed każdą betą 2.0:** test dymny → `gallery.py` + `visdiff.py compare` → `perf.py` (porównanie z punktem wyjścia).

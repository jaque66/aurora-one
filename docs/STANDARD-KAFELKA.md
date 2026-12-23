# Standard kafelka Aurora One

Lista rzeczy, które ma mieć **każdy nowy kafelek** (i każda większa zmiana wyglądu kafelka). Dzięki niej nowe kafelki zachowują się tak samo jak istniejące i nie psują dashboardu.

## 1. Kod

- Typ kafelka w `src/aurora-one.js` (rysowanie w `_pStoT`), wpis w katalogu `AOE_CAT` w `src/editor.js` z grupą i ikoną, ustawienia w zakładce **Treść**.
- Teksty widoczne dla użytkownika po polsku, a ich tłumaczenia w `src/i18n-en-2.js` (blok „uzupelnienia”).
- Nazwy encji przez `_aEntNm(e)` – bez nazwy urządzenia, tak jak w Home Assistancie.
- Automatyczne listy encji pomijają encje ukryte w Home Assistancie (`_aVis`); encja wskazana w kafelku wprost działa zawsze.
- Polecenia do Home Assistanta wyłącznie przez `_call` – dzięki temu działa potwierdzanie wrażliwych akcji (zamki, bramy, garaż).
- Rozmiary w jednostkach kafelka (`cqw`, `cqh`, `clamp`), nie w stałych pikselach; długie teksty skracane wielokropkiem; listy dłuższe niż kafelek przewijane.

## 2. Każdy stan obsłużony

- Encja **niedostępna** (`unavailable`) i encja, **której nie ma** – kafelek pokazuje czytelny stan albo „Wybierz … w edytorze”, nigdy błąd.
- Brak danych (pusta lista, brak prognozy) – krótki napis zamiast pustego kafelka.

## 3. Rozmiar

- Najmniejszy czytelny rozmiar w `AO_MIN` (szerokość × wysokość w px), sprawdzony na tablecie i telefonie. Wariant wyglądu z innym minimum ma własny klucz (np. `room:s`, `clock:wx`).
- Na telefonie kafelek projektowany na pół ekranu musi mieścić się w 4 kolumnach.

## 4. Testy przed oddaniem

| Narzędzie | Co sprawdza | Jak |
| --- | --- | --- |
| `tools/smoke` | każdy typ kafelka na tablecie i telefonie z encjami zwykłymi, niedostępnymi i nieistniejącymi – bez wyjątków i pustych kafelków | `cd tools/smoke && node smoke.mjs` (też w GitHub Actions) |
| `tools/audit.py` | elementy poza kafelkiem, ucięty tekst, nakładanie się – w rozmiarze minimalnym i większym | `python3 tools/audit.py all` (lokalnie, tablet testowy) |
| `tools/gallery.py` | zdjęcie kafelka do galerii `docs/kafelki.md` (zmyślone dane z dema) | `python3 tools/gallery.py <klucz>` |

Nowy kafelek dopisujemy do list `TILES` we wszystkich trzech narzędziach.

## 5. Dokumentacja

- Wiersz w tabeli kafelków w `README.md` i `README.en.md`: nazwa, opis, najmniejszy rozmiar (px) oraz rozmiar w kratkach na telefonie, tablecie i komputerze.
- Zdjęcie w galerii `docs/kafelki.md`.
- Wpis w `CHANGELOG.md` (po polsku, bez odwołań do innych projektów).

## 6. Wydanie

- Wersja: poprawka +0.0.1, nowa funkcja +0.1 (od 2.1); większe zmiany najpierw jako wydanie testowe `X.Y.Z-beta.N`.
- Przed wypchnięciem: `python3 tools/build.py <wersja>`, test dymny, audyt i kontrola danych prywatnych (żadnych prawdziwych nazw, encji ani danych domowników).
- Przy tagu GitHub sprawdza, czy wersja w `manifest.json`, w zbudowanej karcie i w `CHANGELOG.md` zgadza się z tagiem.

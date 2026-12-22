# Przejście z Aurora One 1.x na 2.0

🇬🇧 [English version](MIGRATION-2.0.md)

Aktualizacja z 1.x nie wymaga żadnych ręcznych kroków. Ta strona opisuje, co zmienia się w 2.0, co dzieje się z Twoimi ustawieniami i jak wrócić do 1.x.

## Przed aktualizacją

1. Zrób kopię zapasową Home Assistanta (Ustawienia → System → Kopie zapasowe).
2. Opcjonalnie: w panelu **Aurora One** (pasek boczny Home Assistanta) przy dashboardzie wybierz **Kopie zapasowe → Eksportuj do pliku**.

## Aktualizacja

1. Marketplace (Katalog społeczności; na starszych HA – HACS) → **Aurora One** → zainstaluj wersję 2.0.
2. **Uruchom ponownie Home Assistanta** – 2.0 zmienia integrację (nowe przechowywanie ustawień).
3. Otwórz dashboard Aurora One na koncie **administratora**.

Przy pierwszym otwarciu przez administratora ustawienia domu z YAML karty (pokoje, czujniki, pralka, alarm, blokady, Guard, paliwo, energia…) i opcje karty są przenoszone do integracji. Zobaczysz komunikat z liczbą przeniesionych pokoi. **YAML dashboardu zostaje bez zmian** – służy jako kopia.

Bez restartu Home Assistanta karta działa dalej na ustawieniach z YAML (jak w 1.x), a przeniesienie nastąpi po restarcie.

## Co się zmienia

| Obszar | 1.x | 2.0 |
|---|---|---|
| Ustawienia domu | YAML karty, osobno w każdym dashboardzie | Integracja Aurora One – jedno źródło dla wszystkich urządzeń, zmiany widać od razu na każdym ekranie, 20 ostatnich kopii |
| Edycja ustawień domu | YAML lub kreator | **Ustawienia → Ustawienia domu** (bez YAML) albo Urządzenia i usługi → Aurora One → **Konfiguruj** |
| Pokoje | wpisane ręcznie | mogą być powiązane z obszarem Home Assistanta – czujniki i urządzenia dobierają się same |
| Nowy dashboard | kreator | kreator albo **Gotowe od razu** (pokoje ze wszystkich obszarów jednym dotknięciem) |
| Edytor | ramka z podglądem | na tablecie i telefonie edycja bezpośrednio na dashboardzie (przełącznik „W ramce” / „Na miejscu”), wszystkie opcje kafelków bez YAML |
| Motywy | Pulse, Studio, Material You, Zima, Święta | to samo + motyw **Własny** (własne kolory jasne i ciemne, sprawdzanie kontrastu) |
| Porządki w encjach | lista encji do posprzątania | **Zdrowie systemu** (administrator): kopie zapasowe, naprawy, integracje z błędem, aktualizacje, dysk, baterie, urządzenia offline |

Nic nie znika: wszystkie kafelki, widoki i układy z 1.x działają w 2.0 bez zmian.

## Porządki po przejściu (opcjonalnie)

Gdy wszystko działa, w **Ustawienia → Ustawienia domu** możesz użyć **Wyczyść YAML**. Usuwa przeniesione pola z kart Aurora One w YAML dashboardu (zostaje samo `type`). Przed zmianą zapisywana jest kopia całej konfiguracji dashboardu, a inne karty zostają bez zmian.

Nie czyść YAML, jeśli chcesz zachować możliwość łatwego powrotu do 1.x (patrz niżej).

## Powrót do 1.x

1. Jeśli używasz motywu **Własny**, przełącz motyw na Studio, Pulse lub Material You (1.x go nie zna).
2. Marketplace → **Aurora One** → **⋮ → Zainstaluj inną wersję** → wybierz najnowszą wersję 1.x (w HACS: **⋮ → Pobierz ponownie**).
3. Uruchom ponownie Home Assistanta.

Wersja 1.x czyta ustawienia domu z YAML karty, czyli w stanie z chwili przeniesienia do 2.0. Zmiany ustawień domu zrobione w 2.0 nie trafią do 1.x – w razie potrzeby skopiuj je z **Konfiguruj** w integracji do YAML karty.

Jeśli YAML został wyczyszczony (**Wyczyść YAML**), przywróć konfigurację dashboardu z kopii, którą ta operacja zapisała, albo z kopii zapasowej Home Assistanta.

Układ kafelków jest wspólny dla obu wersji. Opcje dodane w 2.0 (np. własne ikony encji, motyw Własny) 1.x pomija.

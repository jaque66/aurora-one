# Changelog

Wszystkie zmiany w Aurora One. Wersje: poprawka podnosi czwartą cyfrę (1.0.0.1), nowa funkcja – trzecią (1.0.1).

## 1.0.2.1 (2026-12-13)

- Aktualizacja karty zawsze dociera do przeglądarki: adres karty zawiera skrót jej zawartości, więc przeglądarka nie użyje starej kopii zapisanej pod tym samym numerem wersji (np. po ponownej instalacji tej samej wersji).

## 1.0.2 (2026-12-13)

- Kafelek Powiadomienia: pasek zakładek nie jest już ściskany – podkreślenie zaznaczonej zakładki jest zawsze na tej samej linii.
- Widok Kalendarz (oraz lista wydarzeń) pokazuje kalendarze wybrane w kafelku Kalendarz; bez wyboru – kalendarze domyślne.
- Kafelek Media (tryb automatyczny): włączone telewizory i dekodery Android TV z uruchomioną aplikacją są traktowane jak grające (po grających). Zamiast nazwy pakietu pokazywana jest czytelna nazwa aplikacji (np. Orange TV, YouTube, Telewizja), także w widoku Multimedia.
- Motyw Pulse: zorza i akcenty w wybranych w Ustawieniach kolorach są widoczne także w widokach, nie tylko na ekranie głównym.
- **Nowy kafelek „Wstęga domu”:** pierścień cienkich, splecionych nitek w kolorach stanu domu (uwagi, powietrze, światła, komfort) z procentem zdrowia domu i ikonami kategorii; co jakiś czas zamienia się w znak statusu (tarcza z ptaszkiem albo wykrzyknikiem). Dotknięcie otwiera szczegóły, jak Puls domu. Wstęgę można też wybrać na banerze zamiast domku / Pulsu domu.
- **Edytor – przejrzysty panel:** gdy kafelek jest zaznaczony, panel pokazuje tylko jego ustawienia; „Dodaj kafelek”, puste miejsca i kopiowanie układu są widoczne, gdy nic nie jest zaznaczone.
- **Edytor – dock / pasek boczny:** ustawienia widać dopiero po zaznaczeniu docku (dotknięcie w podglądzie albo przycisk „Ustawienia docku”). Nowa opcja: przezroczystość tła docku, niezależna od motywu, osobno dla telefonu i dla tabletu / komputera.
- **Edytor – zwijane grupy w „Dodaj kafelek”:** kliknięcie nazwy grupy zwija ją lub rozwija; stan jest zapamiętywany na urządzeniu.
- **Motyw Zima:** lodowe kolory, padający śnieg w trzech warstwach nad kafelkami, zaspa rosnąca na dole ekranu; co 10 minut przechodzi ludek z łopatą i odgarnia śnieg. Na banerze opcjonalny przycisk, który od razu wywołuje ludka (ustawienia kafelka Baner). Zaspa i ludek tylko na tablecie i komputerze – na telefonie zasłaniałby je dock, zostaje sam śnieg.
- **Motyw Święta:** kolorowe kafelki (czerwień, butelkowa zieleń, granat, złoto, fiolet, turkus), tło z kolorowymi rozmytymi światełkami i delikatnie prószącym śniegiem, girlanda migających lampek u góry ekranu i lampki na kafelkach. Co 12 minut z rogu ekranu wyskakuje Mikołaj, macha i mówi „Ho Ho Ho!” – przycisk na banerze wywołuje go od razu. Mikołaj mówi „Ho Ho Ho!” głosem z syntezatora mowy Home Assistanta (pierwszy działający silnik TTS) (8:00–21:00, wyłączane w Ustawieniach: „Dźwięk Mikołaja”). Na telefonie Mikołaj chowa się poza prawą krawędzią ekranu. Motyw obejmuje wszystko: akcenty złoto-czerwono-zielone zamiast niebieskich (przyciski, zakładki, przełączniki, pasek nawigacji), kolorowe karty z lampkami we wszystkich widokach, świąteczne okna, ustawienia i menu Więcej.
- **Edytor – ustawienia kafelka osobno dla każdego urządzenia:** wszystkie właściwości kafelka (Treść, Styl, Akcje, Widoczność) zmieniane na telefonie, tablecie albo komputerze dotyczą tylko tego urządzenia – np. rozmiar treści 110% tylko na telefonie. W panelu kafelka wybór „Tylko <urządzenie>” / „Wszystkie urządzenia”, informacja, które urządzenia mają własne ustawienia, oraz przyciski „Wróć do wspólnych” i „Zastosuj na wszystkich urządzeniach”. Dotychczasowe ustawienia są wspólne dla wszystkich urządzeń, dopóki ich nie zmienisz.
- Oba motywy do wyboru w Ustawieniach dashboardu i w kreatorze; w trybie lekkim i przy ograniczonym ruchu animacje są ograniczone.

## 1.0.1 (2026-12-12)

- **Język angielski:** cały interfejs – dashboard, kafelki, widoki, edytor, kreator, wygaszacz i panel Aurora One – jest dostępny po angielsku. Język wybierany automatycznie z profilu użytkownika w Home Assistant (polski → polski, każdy inny → angielski); w **Ustawieniach** dashboardu można go wymusić na danym urządzeniu (**Język / Language**: Automatycznie, Polski, English). Polskie moduły (imieniny, szkoła eduVULCAN, ceny paliw, niedziele handlowe) zostają, z angielskimi opisami.
- **English language:** the whole interface is available in English. The language follows the Home Assistant user profile (Polish → Polish, any other → English) and can be forced per device in the dashboard **Settings** (**Language / Język**).

## 1.0.0 – Initial release (2026-12-12)

Pierwsze publiczne wydanie.

- Integracja Aurora One z panelem w pasku bocznym: tworzenie dashboardów (Kreator, Tryb swobodny, Kopia) i lista dashboardów (Otwórz, Edytuj, Kopia, Usuń).
- Karta Aurora One ładowana przez integrację (bez zasobu Lovelace), trzy motywy: Pulse, Studio, Material You.
- Ponad 30 typów kafelków, w tym animowane logo, wszystkie pokoje w jednym kafelku oraz sekcje gotowych widoków.
- Wbudowany edytor (telefon, tablet, komputer), pokoje ze wspólnym szablonem lub własnym układem, gotowe widoki układane z kafelków.
- Wygaszacz z pełnoekranową animacją pogody.

# Changelog

🇵🇱 Polski · [🇬🇧 English](CHANGELOG.en.md)

Wszystkie zmiany w Aurora One. Wersje (od 2.1): poprawka podnosi trzecią cyfrę (2.1.1), nowe funkcje – drugą (2.2). Do 2.0.0.2 poprawki podnosiły czwartą cyfrę. Wydania testowe mają dopisek `-beta.N` (np. 2.1.0-beta.1) i w Marketplace są widoczne po włączeniu „Uwzględnij wersje testowe”.

## 2.7.0 (2027-01-02)

**Restart Home Assistanta:** niepotrzebny przy aktualizacji z 2.6.x – zmieniła się tylko karta, wystarczy odświeżyć stronę. Przy aktualizacji ze starszej wersji potrzebny.

- **Wybór ikony:** zamiast wpisywania nazwy jest menu rozwijane z podglądem, ze wszystkimi ikonami z Home Assistanta (ponad 7000) i z zestawami ikon dodanymi w HA. Wyszukiwarka rozumie też polskie słowa, np. „lampa”, „łóżko”, „okno”. Działa przy pokojach, światłach, encjach urządzeń, w menu świateł, w edytorze kafelków i widoków oraz przy tworzeniu dashboardu.
- **Widok Osoby:** szybsze otwieranie. Lista osób pokazuje się od razu, a mapa używa lekkiego trybu Home Assistanta. Tak samo działa mapa w Aurora Guard.
- **Barwa bieli światła:** niektóre żarówki Zigbee podają nierealny zakres barwy (1000–40000 K), przez co „neutralna” i „zimna” wysyłały wartość, której żarówka nie przyjmowała, a kafelek zostawał przy starym kolorze. Teraz używany jest wtedy zwykły zakres 2000–6500 K, a „neutralna” to 4000 K.
- **Okres rozliczeniowy prądu:** w Ustawieniach domu → Energia, pod ceną, można podać początek i koniec okresu z rachunku oraz włączyć powtarzanie co miesiąc. Widok Energia pokazuje wtedy zużycie i koszt urządzeń w tym okresie oraz który to jego dzień.
- **Aurora Guard w trybie jasnym:** napis „Harmonogram: włączony” jest czytelny (ciemna zieleń), a przyciski cyfr w oknie kodu rodzica mają widoczne obramowanie. Widać też, co jest wybrane: czas raportowania lokalizacji, nagroda za zadanie, dzienny limit i tryb nocny. Pola godzin w harmonogramie blokady i wyszukiwarka aplikacji mają ramki.
- **Nowe rysunki pomieszczeń na górnym banerze:** siłownia, kotłownia, pralnia, jadalnia, garderoba, spiżarnia i piwnica, strych, schody, warsztat, kino domowe, taras i balkon, basen, toaleta. Nieznany rodzaj pomieszczenia dostaje rysunek zwykłego pokoju zamiast przedpokoju.
- **Własne widoki:** rysunek na banerze dobiera się według nazwy albo ikony widoku.
- **Ustawienia → Wygląd → Tło:** większe suwaki przyciemnienia, rozmycia i krycia kafelków, z wyraźnym wypełnieniem i wygodnym uchwytem; przewijanie strony palcem nie przestawia ich przypadkiem. W trybie oszczędnym suwak krycia zaczyna się od 92%, bo tyle wynosi tam najmniejsze krycie.
- **Własna tapeta:** komunikat o ponownym uruchomieniu Home Assistanta pojawia się tylko wtedy, gdy restart jest naprawdę potrzebny. Chwilowy brak połączenia go nie wywołuje.

## 2.6.1 (2027-01-01)

**Restart Home Assistanta:** niepotrzebny przy aktualizacji z 2.6.0 – zmieniła się tylko karta, wystarczy odświeżyć stronę. Przy aktualizacji ze starszej wersji potrzebny.

- **Ustawienia → Moje:** działa zapisywanie własnego docka, strony startowej i listy widoków, a także powrót do ustawień wspólnych („Domyślnie”, „Wróć do wspólnego”). W 2.6.0 przycisk Zapisz niczego nie zapisywał.
- **Wersja angielska:** uzupełnione tłumaczenia w System → Porządki.
- **Puls domu:** otwarte okno nie mruga – odświeża się tylko wiersz, w którym zmieniła się wartość.
- **Dock:** ikona otwartego widoku podświetla się także wtedy, gdy widok (np. Pogoda) jest ułożony z kafelków w edytorze.

## 2.6.0 (2027-01-01)

**Restart Home Assistanta:** potrzebny – ta wersja zmienia także część integracji.

**System**

- **Widok System** zastępuje Zdrowie systemu. W jednym miejscu są: aktualizacje z opisem zmian, postępem i kopią zapasową przed instalacją (domyślnie włączona), pomijanie wersji, kopie zapasowe z „Utwórz teraz”, naprawy, integracje z błędem, dziennik, procesor, pamięć i dysk, słabe baterie, urządzenia offline i porządki w encjach. Powiadomienia i dawne skróty otwierają System. Przywracanie kopii, dodatki i restart całego komputera zostają w Home Assistancie.
- **Potrzebny restart:** po instalacji, aktualizacji lub usunięciu integracji z Marketplace (albo wgranej ręcznie) Aurora One pokazuje administratorowi, że trzeba uruchomić ponownie Home Assistanta, i podaje, która integracja na to czeka – w powiadomieniach i w widoku System.
- **Bezpieczny restart Home Assistanta:** najpierw sprawdzana jest konfiguracja, a przy błędzie, trwającej kopii lub aktualizacji restart się nie odbędzie. Ekran oczekiwania znika sam, gdy dom wróci do pracy.
- **Uprawnienia:** aktualizacje, kopie, restart i porządki może wykonać tylko administrator, pozostałe konta widzą podgląd aktualizacji, baterii i urządzeń. Na urządzeniach, które pytają o kod w Aurora Guard, czynności administratora w widoku System chroni ten sam kod.

**Domownicy i Ustawienia**

- **Domownicy** (Ustawienia → Domownicy): każde konto Home Assistanta może mieć własną listę widoków w menu, własny dock i stronę startową (widok albo pokój). Osoba bez zmian widzi dashboard wspólny. Ukrycie widoku porządkuje menu i nie zastępuje uprawnień Home Assistanta.
- **Prawo do zmiany układu** dla wybranej osoby bez konta administratora. Sprawdza je integracja, a poprzedni układ trafia do kopii. Na początku nikt poza administratorami go nie ma.
- **Zobacz jako ta osoba:** administrator ogląda dashboard tak, jak widzi go wybrany domownik. Pasek u góry kończy podgląd.
- **Ustawienia dopasowane do konta:** lista działów po lewej i jeden otwarty dział – Moje, Wygląd, To urządzenie, Informacje, a u administratora także Ustawienia domu i Domownicy. Ustawienia domu nie są już osobnym widokiem, a progi alarmów klimatu są w nich w zakładce „Klimat i powietrze”. Przyciski Zapisz i Anuluj są pod listą działów.
- **Moje:** każdy sam wybiera swoją stronę startową, dock i widoki w menu. Widoków ukrytych przez administratora nie przywróci.
- **Wspólny ekran** (Domownicy → konto): na koncie tabletu na ścianie Ustawienia pokazują tylko wygląd, to urządzenie i informacje.

**Wygląd**

- **Rysunki widoków w motywie Material You** (także we własnym motywie na jego bazie): płaskie, bez poświaty i fal, w odcieniach wybranego akcentu, w trybie jasnym i ciemnym.
- **Motyw Zima:** przycisk ze śnieżynką w banerze i w Ustawieniach (Wygląd) włącza i wyłącza padający śnieg razem z zaspami. Zastępuje wybór Jasny / ciemny, którego ten motyw nie obsługuje.
- **Motyw Święta:** w Ustawieniach nie ma już wyboru Jasny / ciemny, którego ten motyw nie obsługuje.
- **Wygaszacz w motywach Zima i Święta:** śnieg z motywu już na nim nie pada, widać prawdziwą pogodę.
- **Zakładki w widokach** (Szkoła, Zadania, Kalendarz, Program TV, Sport, Osoby, System, Energia, Automatyzacje, Urządzenia): wybrana jest zaznaczona tak samo jak w Ustawieniach.

**Poprawki**

- **Osoby i Ustawienia:** na tablecie i komputerze przewija się sama lista po prawej, a grafika oraz mapa lub lista działów zostają na miejscu.
- **Otwarte widoki na tablecie:** treść nie znika już po kilku zmianach pod rząd, a widoki z animowanym tłem działają płynniej.
- **Rysunek pokoju i widoku Multimedia:** nutki mrugają także przy telewizorach i dekoderach, które zgłaszają tylko stan „włączony”.

## 2.4.1 (2026-12-31)

**Restart Home Assistanta:** niepotrzebny – zmieniła się tylko karta, wystarczy odświeżyć stronę (Marketplace i tak pokaże prośbę o restart).

- **Widok Zasłony i bramy:** napisy „Odsłoń wszystkie” i „Zasłoń wszystkie” mieszczą się w przyciskach.
- **Wersja angielska:** przetłumaczone brakujące napisy w widokach Energia (podsumowanie dnia), Pogoda (dni tygodnia) i w pokojach (rolety, termostat, czujniki, okna i drzwi) oraz kilkadziesiąt innych.
- **Interaktywne demo.** W README jest odnośnik do pełnoekranowego dema: ten sam dashboard w przeglądarce, na zmyślonym domu, po polsku i angielsku.
- **Nowe zdjęcia w README i galerii kafelków** – z wersji 2.4: motywy, kamery, energia, osoby, radio i ekran dziecka; angielski opis ma własne zdjęcia.

## 2.4.0 (2026-12-31)

**Restart Home Assistanta:** potrzebny – ta wersja zmienia także część integracji.

- **Rozmiar interfejsu.** Ustawienia → To urządzenie: skala całego dashboardu od 70% do 150% (kafelki, widoki, okna i dock), osobno dla każdego urządzenia, także telefonu.
- **Okna wszystkich urządzeń.** Dotknięcie urządzenia otwiera okno Aurory z pełnym sterowaniem, bez przechodzenia do okna Home Assistanta: termostat i klimatyzacja (tryb, program, nawiew, żaluzje, zakres temperatur), wentylator, nawilżacz, podgrzewacz wody, rolety z lamelami, zawory, zamki i alarm z kodem, odkurzacz, kosiarka, syrena, listy wyboru, liczby, teksty, daty i godziny, minutniki, liczniki, aktualizacje, automatyzacje, skrypty i kamery z obrazem na żywo. Okno światła ma też efekty.
- **Zdjęcia pokoi.** Własne zdjęcie u góry widoku pokoju, od krawędzi ekranu, pod nagłówkiem. Po zgaszeniu świateł ciemnieje, po zapaleniu jaśnieje i nabiera ciepłego odcienia. Na zdjęciu jest krótki napis o obecności i światłach (oraz temperaturze, jeśli nie ma jej w widoku). Osobne zdjęcie na dzień i na noc, zmieniane o wschodzie i zachodzie słońca; bez nocnego widać dzienne, przyciemnione. Zdjęcia wgrasz w Ustawienia domu → Pokoje → wybrany pokój. Pokoje bez zdjęcia wyglądają jak dotąd.
- **Grafiki widoków.** Takie samo zdjęcie u góry jak w pokojach można ustawić w każdym innym widoku (Pogoda, Światła, Energia, każda dyscyplina sportu, własne widoki…), osobno na dzień i na noc: Ustawienia domu → Widoki → Grafika. W widoku Światła obraz reaguje na światła całego domu. W widoku Radio na tablecie i komputerze grafika i odtwarzacz zostają na miejscu, a przewija się tylko lista stacji (potrzebna integracja radia nowsza niż 1.2.0). Widoki bez grafiki wyglądają jak dotąd.
- **Widok Kamery.** Wszystkie kamery w jednym miejscu: siatka z obrazem odświeżanym co sekundę, po dotknięciu duży obraz na żywo z pełnym ekranem. Kamera z czujnikiem ruchu pokazuje „ruch” albo godzinę ostatniego. Na żywo działa jedna kamera naraz i wyłącza się po 5 minutach lub po wyjściu z widoku; kamera odkurzacza włącza się tylko na żądanie. Wybór i kolejność kamer: Ustawienia domu → Inne. Widok pojawia się w menu, gdy w Home Assistancie jest kamera.
- **Kafelek Kamera:** obraz co sekundę (wcześniej co 20 sekund) i przycisk ▶, który włącza obraz na żywo w samym kafelku. W edytorze można ustawić „zawsze na żywo”. Kafelek poza ekranem albo zasłonięty widokiem niczego nie pobiera.
- **Grafika u góry widoku nie ucieka, gdy wszystko mieści się na ekranie** (tablet i komputer): treść dopasowuje się do miejsca pod grafiką, więc widoki pokoi, Asystent, Baterie, Multimedia i inne krótkie widoki się nie przewijają. W dłuższych widokach grafika chowa się do góry razem z treścią.
- **Rysunki z linii.** Gotowe grafiki Aurory u góry wszystkich widoków i pokoi, bez wgrywania zdjęć: świecące linie w kolorach zorzy, osobny rysunek dla każdego widoku, a dla pokoju dobrany do jego ikony lub nazwy. Kolory dopasowują się do jasnego i ciemnego motywu, w nocy rysunek lekko przygasa. Rysunki pokazują stan domu: lampy świecą przy zapalonych światłach, radio i multimedia ruszają się, gdy coś gra, Pogoda pokazuje aktualną pogodę, Osoby – kto jest w domu, Baterie – poziom najsłabszej, Kalendarz – dzisiejszy dzień, a do tego ogrzewanie, odkurzacz, zasłony, oczyszczacz, zadania, blokada w Aurora Guard i asystent. W pokoju świeci lampa, a nutki oznaczają, że coś gra. Własne zdjęcie ma pierwszeństwo. Włącznik: Ustawienia domu → Widoki → Rysunki z linii.
- **Galeria obrazów:** zdjęcia pokoi i widoków nie pokazują się już w wyborze tła dashboardu i nie da się ich tam przypadkiem usunąć. Galeria mieści do 150 obrazów (wcześniej 40).
- **Zdjęcie pokoju w tle kafelka.** Kafelki Pokój i Pokoje (wszystkie) mogą mieć zdjęcie pokoju jako tło, delikatne albo wyraźne (edytor → Treść, domyślnie wyłączone). Tło też reaguje na światła i porę dnia.
- **Widoki lepiej wypełniają ekran** (tablet i komputer): karty układają się w kolumnach bez pustych miejsc. Klimat ma dwa jednakowe wykresy obok siebie, a baterie, historia dnia, automatyzacje i urządzenia dwie kolumny.
- **Wiadomość na panel w pokoju:** kafelek i okno pokazują nazwę panelu oraz czy jest połączony. W edytorze można wybrać, na który panel kafelek wysyła wiadomości.
- **Przełącznik „Animacje przejść”** (Ustawienia → To urządzenie) wyłącza animacje otwierania i zamykania widoków, okien i menu.
- Widok Asystent pokazuje obok stanu nazwę wybranego potoku.
- Edytor: przycisk „Wróć do kafelków” w ustawieniach docka.
- **Historia w oknie urządzenia** (także świateł, termostatów i odtwarzaczy oraz w okienkach po przytrzymaniu): wykres dla liczb, a dla stanów (np. drzwi, ruch, światło) oś czasu z łącznym czasem; 24 godziny albo 7 dni.
- **Kreator automatyzacji.** Widok Automatyzacje → „Nowa” (administrator): „Gdy…”, „Tylko jeśli…” i „Zrób…” z listy urządzeń, domowników, godzin, wschodu i zachodu słońca oraz powiadomień na telefon. Na dole widać całe zdanie, a przed zapisem Home Assistant sprawdza treść. Kreator zmienia i usuwa tylko automatyzacje utworzone w Aurorze; pozostałe otwiera w edytorze Home Assistanta.
- Okno automatyzacji (dotknięcie jej nazwy) pokazuje opis i ostatnie uruchomienia z wynikiem, np. „warunki niespełnione”.
- **Widok „Urządzenia”** (administrator): lista według pokojów z wyszukiwaniem i filtrami „Bez pokoju” oraz „Nie odpowiadają”; zmiana nazwy i pokoju urządzenia, nazw i ikon jego elementów oraz ich ukrywanie.
- Nowa akcja Home Assistanta `aurora_one.kids_award`: automatyzacja może przyznać punkty za zadanie, np. po naciśnięciu przycisku w powiadomieniu.
- **Powiadomienia → zakładka „System”** (administrator): wymagany restart lub odświeżenie, naprawy Home Assistanta i integracje z błędem, każda sprawa osobno, z przejściem do właściwej strony ustawień. Zakładkę można wyłączyć w ustawieniach kafelka.
- **Szkoła (eduVULCAN 0.7):** dni wolne w planie są osobnymi wpisami z zakresem dat, a nie całodziennymi lekcjami; lekcje odwołane, przeniesione, dodatkowe i zmienione mają kolorowe etykiety; Frekwencja pokazuje treść uwag; gdy dziennik nie udostępnia skrzynki, widać powód zamiast „0 nieprzeczytanych”.
- Poprawka: menu „Więcej” w docku otwiera się także nad otwartym widokiem (np. Światła, Osoby, Sport, Energia). Na tablecie i komputerze ma trzy kolumny i nie wychodzi już poza górną krawędź ekranu.
- Poprawka: przewijanie palcem na telefonie i tablecie nie zmienia już przypadkiem świateł ani temperatury. Suwaki reagują dopiero na wyraźny ruch w bok albo krótkie dotknięcie, a zatrzymanie palcem przewijającej się listy niczego nie naciska.
- Napis „Ruch: wykryto / brak” w kafelku czujników pokoju otwiera okno czujnika ruchu.
- Rozbrojenie alarmu bez kodu, otwarcie zaworu, start kosiarki i instalacja aktualizacji wymagają potwierdzenia.
- Okno przycisku lub sceny, których nikt jeszcze nie użył, ma przycisk „Uruchom” (wcześniej go brakowało). Hasła w polach tekstowych nie są pokazywane.
- Okna na dużych monitorach nie wychodzą już poza wysokość ekranu.
- **Radio:** stacja jest rozpoznawana poprawnie także wtedy, gdy adres strumienia kończy się ogólnym słowem (np. „stream”).
- **Widok Radio:** listy rozwijane karty radia (grupa, kategoria, urządzenia) mają wygląd menu Aurory.

## 2.3.0 (2026-12-29)

**Restart Home Assistanta:** niepotrzebny przy przejściu z 2.2.0 lub nowszej – wystarczy odświeżyć stronę, a komunikat Marketplace o restarcie można pominąć. Potrzebny przy przejściu ze starszej wersji.

- **Nowe: wyszukiwarka.** Wpisz „lampa kuchnia”, „rolety” albo „pogoda” i od razu otwórz urządzenie, pokój, widok lub scenę. Szuka po nazwie, pokoju i rodzaju, bez polskich znaków, z odmianą i drobnymi literówkami. Otwiera się z menu „Więcej”, lupą w nagłówku widoku i klawiszem „/” na komputerze.
- **Nowy kafelek „Szukaj”** oraz ikona „Szukaj” do docka. Ikona jest domyślnie wyłączona; włączysz ją w edytorze, w ustawieniach docka, osobno dla telefonu i tabletu / komputera.
- Światła, gniazdka i wentylatory można przełączyć prosto z listy, a sceny uruchomić. Zamki, bramy i rolety działają tylko ze swoich okien.
- **Energia pokazuje urządzenia.** Widok i kafelek „Energia” biorą listę z ustawień Energii w Home Assistancie (Ustawienia → Panele → Energia, „Poszczególne urządzenia”): zużycie dziś, z 7 dni i z miesiąca oraz moc w tej chwili. Działa także bez licznika całego domu; widok jest wtedy w „Więcej”, a jego ikonę w docku włączysz w edytorze.
- **Koszt prądu.** Po wpisaniu ceny 1 kWh (Ustawienia domu → Energia) widok i kafelek „Energia” pokazują też koszt, łączny i każdego urządzenia, w walucie z Home Assistanta.
- **Animowany przepływ prądu.** Domy z fotowoltaiką, baterią lub licznikiem mocy mają w widoku „Energia” nowy schemat: płynące kropki pokazują kierunek, a ich szybkość moc między panelami, siecią, baterią, domem i czterema urządzeniami o największym poborze. Obwód domu pokazuje, skąd pochodzi prąd. Na tablecie i komputerze schemat biegnie w poziomie, na telefonie w pionie. Czujniki mocy są brane z ustawień Energii w Home Assistancie albo z nowej zakładki Ustawienia domu → Energia.
- **Ustawienia w kategoriach.** Karty są pogrupowane na Dom, Wygląd, To urządzenie i Informacje, a na tablecie i komputerze stoją w kolumnach bez pustych miejsc. Własny układ tego widoku, jeśli jest zapisany, zostaje bez zmian.
- Administrator znajdzie też skrypty, automatyzacje i zakładki Ustawień domu. Konta bez prawa edycji nie widzą blokad ani encji Aurora Guard.

## 2.2.1 (2026-12-28)

**Restart Home Assistanta:** niepotrzebny przy przejściu z 2.2.0 – wystarczy odświeżyć stronę, a komunikat Marketplace o restarcie można pominąć. Potrzebny przy przejściu ze starszej wersji.

- Asystent głosowy: tło satelity Voice Satellite nie zostaje już na ekranie po wybraniu asystenta ani po przerwaniu rozmowy.
- Telefon: w trakcie rozmowy z asystentem nad dolnym menu pojawia się pasek ze stanem (słucham, myślę, odpowiadam) i przyciskiem **„Przerwij”**; w widoku „Asystent” rozmowę przerywa przycisk mikrofonu. Pole wiadomości nie chowa się już pod dolnym menu.
- Asystent głosowy korzysta z satelity wybranej w danej przeglądarce, więc każdy telefon steruje swoją.
- Zdrowie systemu: komunikat „Dokończ aktualizację Aurora One” nie pojawia się już bez powodu, gdy Home Assistant dopiero się uruchamia, a po restarcie znika sam także na wygaszaczu.
- Powiadomienia: najbliższe wydarzenie z kalendarza pojawia się dopiero na 7 dni przed terminem. Wcześniej mogło dotyczyć odległej daty (nawet za 3 miesiące), a podpis z samym dniem tygodnia sugerował najbliższy tydzień. Dalsze wydarzenia są w widoku „Kalendarz”.

## 2.2.0 (2026-12-28)

Stabilne wydanie 2.2. Najważniejsze nowości: kafelek **„Na teraz”**, który sam dobiera zawartość do pory dnia i sytuacji, widok **„Światła”** z podziałem na pomieszczenia i edycją, **„Dlaczego?”** (co ostatnio włączyło lub wyłączyło urządzenie), **raport tygodnia**, **dashboard dla dziecka** i **punkty za obowiązki**, widok **„Osoby”** z mapą i danymi urządzeń, wspólny widok **„Sport”** (piłka nożna, NBA i Formuła 1), szybsze działanie na słabszych tabletach, kafelek **„Kod QR”**, własne menu świateł w docku, zapisane stacje radia, asystent wbudowany w aplikację Kiosk Satellite, potwierdzenie startu odkurzacza oraz **harmonogram aplikacji w Aurora Guard** (wymaga Aurora Guard 2.12 na telefonie i nowego szablonu w Home Assistancie). Szczegóły są w opisach wersji beta poniżej.

**Restart Home Assistanta:** potrzebny (także przy przejściu z 2.2.0-beta.2) – ta wersja zmienia część działającą w HA. Przy kolejnych wydaniach Marketplace nadal będzie prosić o restart po każdej aktualizacji, a Aurora One pokaże w „Zdrowiu systemu”, czy naprawdę jest potrzebny.

Zmiany od 2.2.0-beta.2:

- **Widok „Osoby”** – osoby z Home Assistanta na mapie, a obok karta każdej osoby: gdzie jest i od kiedy, odległość od domu, dokładność pozycji oraz jej urządzenia z poziomem baterii, ładowaniem i pozostałymi danymi, które udostępniają. Listę osób wybierzesz w Ustawieniach domu → Inne.
- **Widok „Sport”** – Piłka nożna, Koszykówka NBA i Formuła 1 są teraz w jednym widoku z przełącznikiem dyscypliny. Kafelki i dawne skróty otwierają od razu właściwą dyscyplinę, a dyscypliny włącza się jak dotąd w Ustawieniach domu → Widoki.
- **Szybsze działanie na słabszych tabletach**: zmiana jednego czujnika wymienia tylko jego kafelek (wcześniej często wszystkie), rysowanie ekranu głównego zajmuje ok. 4 razy mniej czasu, a otwarty widok i ekran główny pod nim nie są rysowane bez potrzeby.
- **Restart tylko wtedy, gdy jest potrzebny** – po aktualizacji Aurora One sprawdza, co się zmieniło, i pokazuje w powiadomieniach oraz w „Zdrowiu systemu”, czy wystarczy odświeżyć stronę, czy trzeba uruchomić ponownie Home Assistanta. Komunikat widzi administrator.
- „Na teraz” i kafelek **Domownicy**: osoba jest „w domu” także wtedy, gdy wewnątrz strefy domowej jest dodatkowa, mniejsza strefa.
- Kafelek Media: na wąskim i niskim kafelku długa nazwa urządzenia nie wchodzi już pod przyciski.
- „Na teraz”: w wąskiej komórce przyciski rolet i bram są pod nazwą, dzięki czemu nazwa jest czytelna.
- Galeria kafelków: zdjęcia nowych kafelków „Na teraz”, „Raport tygodnia”, „Punkty dziecka” i „Kod QR”.

## 2.2.0-beta.2 (2026-12-27) – wydanie testowe

- **Widok „Światła”** – wszystkie światła domu w sekcjach pomieszczeń: pokoje z Ustawień domu, dalej pozostałe obszary Home Assistanta. Dotknięcie włącza lub wyłącza, przytrzymanie otwiera jasność i kolor. Przycisk „Zgaś” działa dla pomieszczenia albo całego domu. Światła ukryte w Home Assistancie są pomijane, a gniazdko dodane jednocześnie jako przełącznik i światło pokazuje się raz. Przycisk „Edytuj widok” (administrator) pozwala ukryć światło, zmienić jego nazwę, ikonę, pomieszczenie i kolejność albo dodać przełącznik. Widok jest w menu „Więcej”, można go też dodać do docka albo ukryć w Ustawieniach domu.
- **Aurora Guard: harmonogram aplikacji** – w oknie „Limity czasu” każda aplikacja może mieć osobne ustawienie na każdy dzień tygodnia: liczba minut, brak limitu albo „niedostępna” (ikona kalendarza przy aplikacji). Przyciski kopiują poniedziałek na dni robocze lub cały tydzień. W „Blokady teraz” widać aplikacje, które dziś są niedostępne. Wymaga Aurora Guard 2.12 na telefonie i nowego szablonu w Home Assistancie.
- **Zapisane stacje radia** – okno odtwarzacza radia z integracji Frontier Silicon ma listę stacji zapisanych w pamięci radia. Grająca stacja jest zaznaczona, a wybór stacji włącza wyłączone radio.
- Asystent na tablecie z aplikacją Kiosk Satellite: widok Asystent, mikrofon, zatrzymanie rozmowy, wyciszenie i wybór potoku korzystają z asystenta wbudowanego w aplikację. Wcześniej widok pokazywał „Satelita niedostępny”, choć asystent działał.
- Odkurzacz: przed uruchomieniem sprzątania pojawia się pytanie o potwierdzenie, jak przy zamkach i bramach. Wznowienie po pauzie i sprzątanie zaznaczonych pokoi działają bez pytania. Wyłącza się to w edytorze razem z potwierdzaniem zamków i bram.
- Dock na telefonie: mniejsze okręgi zaznaczenia – zaznaczony ekran główny i otwarte menu Światła nie nachodzą już na siebie. Pole dotyku ikon zostało takie samo.
- Multimedia: dekoder Android TV, który zamiast aplikacji zgłasza tylko usługę pilota, ma opis „włączony” (wcześniej „Service”). Telewizor TCL na wejściu HDMI lub antenie ma opis „TV / HDMI” (wcześniej zawsze „Telewizja”), a ekran startowy Google TV – „Ekran główny”.
- Kafelek Media: gdy urządzenie nie podaje tytułu, widać jego nazwę, a pod nią stan lub aplikację (wcześniej w niskim kafelku był sam stan, bez nazwy). Telewizory i dekodery mają ikonę telewizora.

## 2.2.0-beta.1 (2026-12-25) – wydanie testowe

- **Kafelek „Na teraz”** – dashboard, który sam się zmienia. Kafelek pokazuje od 1 do 4 zwykłych kafelków dobranych do pory dnia (poranek, dzień, wieczór, noc), obecności (osobny zestaw, gdy nikogo nie ma w domu) i tego, co się dzieje: alarm, minutnik, trwający mecz, muzyka, sprzątanie. Zmienia się spokojnie – najwyżej co 5 minut w tej samej porze i nigdy tuż po dotknięciu; tylko alarm pojawia się od razu. Reszta układu zostaje na miejscu.
- Automat można wyłączyć w kafelku (stały zestaw) albo na jednym urządzeniu (Ustawienia → Wygląd → „Na teraz – automatyczny dobór”), a bieżący zestaw przypiąć pinezką. W edytorze: co może się pojawiać, godziny pór dnia, liczba kafelków, kamera i lista zadań.
- **„Dlaczego?”** – w oknie urządzenia (przytrzymanie światła, okna termostatu, rolety, wentylatora, przełącznika itd.) widać, co je ostatnio włączyło lub wyłączyło: automatyzacja (z nazwą i tym, co ją wyzwoliło), skrypt, osoba, asystent głosowy, inne urządzenie albo samo urządzenie (przycisk, pilot, aplikacja producenta). Pod spodem lista wcześniejszych zmian z 3 dni. Działa także dla multimediów (telewizory, głośniki, odtwarzacze). W widokach (np. Multimedia, Ogrzewanie, Bramy, pokój) okno otwiera dłuższe przytrzymanie urządzenia; przyciski sterujące działają jak dotąd. Dane pochodzą z dziennika Home Assistanta.
- **Własne menu „Światła” z docka** – Ustawienia domu → Menu świateł (albo „Edytuj menu” na dole samego menu, dla administratora): wybór świateł, kolejność, nazwy i ikony, bez wpływu na pokoje i kafelki. Bez własnej listy menu układa się samo, jak dotąd.
- **Raport tygodnia** – nowy widok i kafelek: temperatura i wilgotność w pokojach, PM2.5, najdłużej włączone światła, prania, energia z sieci (gdy skonfigurowany jest panel Energia) i słabe baterie, z porównaniem do poprzedniego tygodnia.
- **Dashboard dla dziecka** – panel Aurora One → Nowy dashboard → „Dla dziecka”: osobny, prosty ekran z obowiązkami i punktami, planem lekcji, zadaniami domowymi i sprawdzianami, pogodą oraz światłami w pokoju (z jasnością i kolorem). Trzy motywy: Jednorożec, Auta i Gaming. Lista obowiązków, konto i pokój dobierają się po imieniu; ten sam formularz służy później do edycji. Dashboard pokazuje się tylko wybranym kontom i administratorom.
- **Punkty za obowiązki** – dziecko zgłasza obowiązek, rodzic potwierdza go w widoku Zadania i wtedy naliczają się punkty. W Zadaniach widać sumę punktów i wartość każdego obowiązku (rodzic zmienia ją dotknięciem: 1, 2, 3, 5 lub 10); nowy kafelek „Punkty dziecka” prowadzi do listy dziecka. Dotyczy list `todo.zadania_<imię>`. Wymaga ponownego uruchomienia Home Assistanta po aktualizacji.
- **Kafelek „Kod QR”** – dowolny tekst jako kod QR: adres strony, Wi-Fi dla gości, numer telefonu; opcjonalny podpis. Kod powstaje na urządzeniu, tekst nie jest nigdzie wysyłany.

## 2.1.0 (2026-12-25)

Stabilne wydanie 2.1. Najważniejsze nowości: **tło z grafiką** (gotowe zestawy dla każdego motywu albo własny obraz), **Piłka nożna i Koszykówka NBA** (widoki, kafelki i zakładki w Powiadomieniach) oraz **lista widoków** w Ustawieniach domu, w której włączasz i wyłączasz widoki. Szczegóły w opisach wydań testowych poniżej. Po aktualizacji uruchom ponownie Home Assistanta.

Zmiany od 2.1.0-beta.3:


- Okno powiadomień (dzwoneczek w nagłówku widoku): aktualna zakładka jest podkreślona równą linią, jak na kafelku Powiadomienia – wcześniej podkreślenie zawijało się na końcach.
- Własne tło nie znika już po zapisaniu Ustawień domu (np. po włączeniu lub wyłączeniu widoku) i powrocie na ekran główny.

## 2.1.0-beta.3 (2026-12-24) – wydanie testowe

- Dotknięcia po zapisaniu ustawień: po każdej zmianie konfiguracji (np. „Zapisz” w Ustawieniach domu, także z innego urządzenia) otwarty dashboard liczył każde dotknięcie podwójnie aż do odświeżenia strony – światło włączało się i od razu gasło. Teraz dotknięcie działa zawsze raz.

## 2.1.0-beta.2 (2026-12-24) – wydanie testowe

- **Ustawienia domu → Widoki** – lista wszystkich widoków z przełącznikami. Odznaczony widok znika z menu i z docka na wszystkich urządzeniach (kafelki, które go otwierają, działają dalej). Tu włącza się też Formułę 1, Piłkę nożną i Koszykówkę NBA (wcześniej w zakładce Inne).
- Ustawienia domu → Urządzenia do pilnowania: drugie pole to przełącznik „ważne” (czerwone powiadomienie). Wcześniej formularz pokazywał je jako nazwę („true” / „false”), a jego edycja mogła zmienić zwykłe powiadomienie w ważne.
- Ustawienia domu: wyczyszczone pole liczbowe (np. minimum wilgotności) wraca do wartości domyślnej zamiast zapisywać 0; ponowne wpisanie tej samej wartości nie oznacza już niezapisanych zmian; przy pokoju z obszarem widać odtwarzacze dobrane z obszaru.
- Termostat pokoju wybrany w Ustawieniach domu (albo w kreatorze) jest widoczny także na kafelku i w oknie pokoju – wcześniej tylko w widoku pokoju i w Ogrzewaniu.
- Piłka nożna i NBA: gdy źródło wyników nie odpowiada, zostają ostatnie znane mecze i tabele z informacją, z której godziny są dane (także po odświeżeniu strony); awaria jednej ligi nie usuwa jej meczów z listy.
- Po aktualizacji bez ponownego uruchomienia Home Assistanta administrator dostaje w Zdrowiu systemu i w powiadomieniach wpis „Dokończ aktualizację Aurora One”, a widok i kafelki meczów mówią wprost, że potrzebny jest restart.

## 2.1.0-beta.1 (2026-12-23) – wydanie testowe

- Nowa numeracja wersji: poprawki podnoszą trzecią cyfrę (2.1.1), nowe funkcje – drugą (2.2). Numer wersji integracji w Home Assistancie zgadza się teraz z numerem wydania.
- Tło z grafiką: półprzezroczyste kafelki mają efekt rozmycia od razu po otwarciu dashboardu – wcześniej na części tabletów pojawiał się dopiero po pierwszym przewinięciu ekranu.
- **Kafelki Piłka nożna i Koszykówka NBA** (katalog kafelków → Informacje): mecze na żywo i najbliższe, z wynikiem, minutą lub kwartą; „Więcej” otwiera widok. **Zakładki Piłka i NBA w Powiadomieniach** – do włączenia w ustawieniach kafelka Powiadomienia (Zakładki); zakładka podświetla się, gdy trwa mecz.
- **Piłka nożna i Koszykówka NBA** – nowe widoki (włączane w Ustawieniach domu → Inne): mecze na żywo z minutą, terminarz na najbliższe dni, wyniki z ostatnich dni i tabele (NBA: konferencje Wschodnia i Zachodnia). W piłce wybierasz ligi do śledzenia (na urządzeniu): Premier League, LaLiga, Bundesliga, Serie A, Ligue 1, Eredivisie, Liga Portugal, Liga Mistrzów, Liga Europy, Liga Konferencji oraz mecze reprezentacji – bez żadnej konfiguracji (dane ESPN). Ekstraklasa, I liga i Puchar Polski są dostępne po wpisaniu przez administratora darmowego klucza API-Football (100 zapytań dziennie; integracja oszczędza limit). Wymaga ponownego uruchomienia Home Assistanta po aktualizacji.
- Zestawy teł dla motywów: Studio, Pulse, Zima, Święta i Material You mają własne gotowe grafiki (Material You w odcieniach wybranego akcentu, Studio i Material You w wersji jasnej i ciemnej); motyw Własny pokazuje wszystkie. Wgrane obrazy są dostępne w każdym motywie, a tło zapamiętuje się osobno dla każdego motywu.
- Widoki na telefonie i tablecie z dockiem na dole przewijają się aż do dołu ekranu (pod dockiem), tak jak ekran główny – wcześniej kończyły się nad dockiem.
- Program TV, Radio i Ustawienia domu przy tle z grafiką: zawartość leży na kafelku (tło i krycie jak pozostałe kafelki), dzięki czemu jest czytelna na każdym obrazie.
- Menu w nagłówku widoku: otwiera się za każdym razem – po przerysowaniu widoku (np. po zmianie tła) pozostała niewidoczna kopia menu mogła powodować, że dotknięcie nazwy widoku nic nie robiło aż do odświeżenia; menu ma też własną warstwę nad kafelkami z efektem szkła.
- **Tło z grafiką** (Ustawienia → Wygląd → Tło, we wszystkich motywach): pięć gotowych grafik (Zorza, Góry nocą, Zimowy las, Świt, Ocean) albo własny obraz – wgrany z telefonu lub komputera albo wybrany z Multimediów Home Assistanta. Obraz jest zmniejszany w przeglądarce (najdłuższy bok 1920 px, WebP) i zapisywany w integracji Aurora One. Suwaki: przyciemnienie (w trybie jasnym rozjaśnienie), rozmycie i krycie kafelków; kadrowanie: wypełnij ekran lub cały obraz, góra / środek / dół. Tło i jego ustawienia zapisują się na urządzeniu, jak motyw (każde urządzenie może mieć inne tło albo żadne; z „Mój wygląd na wszystkich urządzeniach” – na koncie); wgrane obrazy trafiają do wspólnej galerii (wgrywanie i usuwanie – administrator). Kafelki nad obrazem są półprzezroczyste (baner, kafelki z własnym kolorem, menu nagłówka i wysuwane okienka bez zmian); w trybie oszczędnym prawie pełne i bez efektu szkła. Obraz jest statyczną warstwą – nie obciąża przewijania. Wgrywanie obrazów wymaga ponownego uruchomienia Home Assistanta po aktualizacji (gotowe grafiki działają od razu).

## 2.0.0.2 (2026-12-23)

- Ustawienia domu → Klimat i powietrze: czujniki temperatury i wilgotności pokazują się poprawnie – edytor czytał pary w odwrotnej kolejności (nazwa pokoju brana za encję → komunikat „nie ma takiej encji”), a zapis tej zakładki mógł je odwrócić i wyłączyć alarmy klimatu.

## 2.0.0.1 (2026-12-23)

- Przycisk **Ustawienia domu** (dla administratora) znów jest na górze Ustawień – w 2.0.0 nie pojawiał się w żadnym motywie, przez co z karty nie dało się wejść do ustawień domu (np. włączyć Formuły 1).

## 2.0.0 (2026-12-23)

Stabilne wydanie 2.0 – to samo co 2.0.0-rc.1 (bez zmian w kodzie): ustawienia w integracji, edycja bez YAML, start z obszarów Home Assistanta, motyw Własny, Zdrowie systemu i wygaszacz z animowaną pogodą. Przejście z 1.x odbywa się samo – szczegóły w docs/MIGRACJA.md.

## 2.0.0-rc.1 (2026-12-22) – wydanie testowe

Kandydat do wersji 2.0: ustawienia przeniesione do integracji, edycja bez YAML, start z obszarów Home Assistanta, motyw Własny i Zdrowie systemu. Przejście z 1.x odbywa się samo; szczegóły i powrót do 1.x: [docs/MIGRACJA-2.0.md](docs/MIGRACJA-2.0.md).

- Menu w nagłówku widoku (nazwa widoku → Ekran główny, Pomieszczenia, Widoki) w motywach Pulse, Zima i Święta ma pełne, nieprzezroczyste tło – wcześniej prześwitywała przez nie treść widoku i menu było nieczytelne.
- Widok Pogoda: podpisy parametrów (Temperatura, Odczuwalna, Wilgotność, Zachmurzenie…) na telefonie i w wąskim oknie mieszczą się w swoich kafelkach – wcześniej wychodziły poza obrys.
- **Widok Klimat:** przy każdym pokoju przełącznik wykresu z 24 h – temperatura albo wilgotność (jak w Panelu pokoju; wybór wspólny z Panelem pokoju).
- **Silnik motywów (początek):** kolory wszystkich motywów (Studio jasny i ciemny, Pulse z akcentami, Zima, Święta, Material You) w jednej tabeli tokenów, z której powstają style; nowe tokeny kolorów stanu (ok, uwaga, alarm, info) osobno dla trybu jasnego i ciemnego; audyt kontrastu tokenów (`tools/contrast.mjs`) – wszystkie motywy i tryby przechodzą.
- **Tryb jasny bez przekolorowania w locie:** kolory stanu w kafelkach, widokach i oknach (zielony, żółty, czerwony, błękitny…) są tokenami z osobną wartością dla trybu jasnego, zamiast przepisywania stylów po każdej zmianie na ekranie – wygląd bez zmian (sprawdzony automatycznie na 30 ekranach, tablet i telefon, Studio i Material You, jasny i ciemny), mniej pracy przeglądarki przy każdej aktualizacji. Pierścień jakości powietrza (widok Powietrze, kafelek Wskaźnik, Szkoła, Zadania) w trybie jasnym ma teraz także czytelny, ciemniejszy kolor.
- **Tryb jasny – czytelniejsze ikony i akcenty:** ikony włączonych świateł, liczniki świateł w pokojach, zakładki i inne elementy w ciepłym akcencie mają w trybie jasnym ciemniejszy odcień (nowy token „ciepły akcent jako tekst / ikona”); kolejne pastelowe kolory stanu (złoty, bursztynowy, różowy, błękitny, szaroniebieski…) i kolory stanu w arkuszach stylów mają czytelny zamiennik w trybie jasnym. Baner i dock (granatowe także w trybie jasnym) zachowują jasne kolory. Tryb ciemny bez zmian.
- Tryb jasny w widokach: puste kółka zadań, przyciski „Pokaż” w Multimediach, ikony i opisy w Aurora Guard, procent w panelu pokoju, ikona ruchu i włączonego odtwarzacza oraz fioletowe ikony (kalendarz, alarm „noc”) czytelne na jasnym tle; Material You jasny: przełącznik motywu i prognoza w banerze, wiersze w Kalendarzu. Audyt czytelności na tablecie: w Studio i Material You w trybie jasnym zostały tylko elementy celowo przygaszone.
- Edytor: na tablecie i telefonie (ekran dotykowy) domyślnie edycja bezpośrednio na dashboardzie – na tablecie z panelem po prawej stronie (zwinięty panel = dashboard na pełną szerokość); na komputerze edycja w ramce urządzenia. Przycisk „W ramce” / „Na miejscu” w nagłówku edytora zmienia tryb i zapamiętuje wybór na urządzeniu.
- Edytor: własna ikona każdej encji w kafelkach Pokój (Własne encje), Światła – siatka i Sceny i tryby – dotknij ikony przy encji (wcześniej tylko w YAML).
- **Tłumaczenie angielskie uzupełnione:** około 200 brakujących napisów (widoki, okna, edytor, panel Aurora One, Ustawienia domu, kreator, komunikaty, stany na kafelkach – „1 uwaga”, „6 nowe”, „zostało 0:47”, „otwarte / zamknięte”, „w domu”).
- README i dokumentacja: instalacja, aktualizacja i wersje testowe przez Marketplace (Katalog społeczności) wbudowany w Home Assistanta zamiast HACS; przycisk „Otwórz w Marketplace”; HACS opisany dla starszych wersji HA.
- README: opis nowości 2.0 (ustawienia w integracji, Gotowe od razu, edycja na miejscu na tablecie, opcje kafelków bez YAML).
- Dokumentacja: przejście z 1.x na 2.0 i powrót do 1.x (docs/MIGRACJA-2.0.md, po angielsku docs/MIGRATION-2.0.md); galeria kafelków po angielsku (docs/tiles.md, zrzuty z interfejsem angielskim).
- Edytor: wszystkie kafelki mają opcje w jednej definicji (dołączyły Baner, Pokoje, Logo, Tekst, a Pokój, Panel pokoju, Światła – siatka i Sceny jako bloki edytora); w Logo ikonę wybiera się z listy ikon zamiast wpisywać nazwę; panel ostrzega o wymiarach pokoi spoza zakresu.
- Edytor: kolejne 14 kafelków opisanych jedną definicją (Światła, Zasłony i bramy, Domownicy, Minutniki, Aurora Guard, Kalendarz, Powiadomienia, Media, Pasek pokoi, Encja, Sterowanie światłem, Sekcja widoku, Puls domu, Wstęga domu) – panel ostrzega też o nieistniejących encjach na listach; przycisk przywrócenia ikony z encji w kafelku Encja.
- Edytor: opcje 14 kafelków (Zegar, Pogoda, Sekcja pokoju, Alarmy, Odkurzacz, Powietrze, Termostat, Kamera, Alarm, Klimatyzacja, Suwak, Lista zadań, Wskaźnik, Wykres) opisane jedną definicją – panel, wartości domyślne i sprawdzanie z jednego miejsca; panel ostrzega o brakującej lub nieistniejącej encji, encji złego typu, polu, które nie jest liczbą, i minimum większym od maksimum.
- Usunięty nieużywany kod dawnego edytora układu i dawnego edytora wygaszacza (wszystko edytuje jeden edytor).
- **Zdrowie systemu** (dawne „Porządki w encjach”, tylko administrator): nowa zakładka Przegląd – kopia zapasowa (wiek ostatniej, nieudana próba, przycisk „Kopia teraz”), naprawy Home Assistanta (bez zignorowanych), integracje, które się nie uruchomiły, czekające aktualizacje, miejsce na dysku, słabe baterie (poniżej progu z ustawień, domyślnie 20%) i urządzenia bez łączności dłużej niż 24 godz.; każda pozycja z listą szczegółów i przejściem do właściwej strony HA. Sprawy wymagające uwagi pojawiają się w powiadomieniach (dzwonek w nagłówku i licznik na ekranie głównym) z przejściem do widoku. Dane sprawdzane co 15 min, przegląd encji najwyżej co 30 s – bez dodatkowych przerysowań ekranu.
- Tłumaczenie angielskie: napisy złożone z części „a · b” tłumaczone pełnymi wzorcami także bez polskich znaków.
- Nowy motyw **Własny** (Ustawienia → Motyw): wygląd bazowy Studio lub Material You oraz własny akcent, tło i kafelek osobno dla trybu jasnego i ciemnego. Tekst, tekst pomocniczy i odcienie akcentu dobierają się same z zachowaniem czytelności, a przy każdym trybie widać kontrast. Motyw można wyeksportować (tekst JSON, kopiowany do schowka) i zaimportować na innym urządzeniu; zapisuje się też razem z „Mój wygląd na wszystkich urządzeniach”.
- Material You: domek w banerze rysowany kolorem tekstu banera (w trybie jasnym był prawie niewidoczny).
- Akcenty Studio (zieleń, fiolet, koral, bursztyn, morski, grafit) w tabeli motywów i w audycie kontrastu; w trybie jasnym akcent Bursztyn i Morski ma ciemniejszy kolor „włączone” (czytelny na kafelku).
- Wykresy: linia rysowana kolorem akcentu ma kolor ustawiony w stylu (wcześniej w atrybucie, którego przeglądarka nie odczytuje ze zmiennej).
- Kontrast: tekst pomocniczy w Studio jasnym minimalnie ciemniejszy (czytelny także na polach w kafelkach); Material You w trybie jasnym z akcentem Bursztyn i Morski – ciemniejszy akcent, czytelny na kafelku.
- **Pokoje z obszarów Home Assistanta:** pokój powiązany z obszarem (pole „Obszar Home Assistanta” w Ustawieniach domu) dobiera na bieżąco czujniki (temperatura, wilgotność, natężenie światła, ruch, drzwi i okna, zalanie), termostat, urządzenia (światła, gniazdka, wentylatory, rolety) i odtwarzacze – także przez urządzenie przypisane do obszaru; nowe urządzenie w obszarze pojawia się samo. Przełączniki będące ustawieniami innych urządzeń (np. blokada przycisków oczyszczacza, słowo wybudzania asystenta głosowego) i lampki-wskaźniki nie trafiają na listę urządzeń pokoju – także w kreatorze. Filtr nazw kreatora zawężony: lampy z „panel”, „hdmi” albo „sync” w nazwie (np. Panel LED, listwa podświetlenia za telewizorem) nie są już pomijane. Pola ustawione ręcznie mają pierwszeństwo, ręczna lista urządzeń zastępuje listę z obszaru. Piętra z Home Assistanta.
- **Start bez konfiguracji – „Gotowe od razu”:** na ekranie startowym nowego dashboardu jedno dotknięcie tworzy pokoje ze wszystkich obszarów z urządzeniami (w kolejności pięter, bez obszarów na zewnątrz) i wspólne encje domu (pogoda, temperatura na zewnątrz, kalendarze, baterie…); w ustawieniach zapisane są tylko odwołania do obszarów. Użytkownik bez uprawnień administratora zamiast komunikatu „poproś administratora” widzi dashboard zbudowany z obszarów.
- **Kreator:** pola pokoju, których nie zmieniono w kreatorze (czujniki, urządzenia, odtwarzacze), zostają powiązane z obszarem i aktualizują się same; zapisywane są tylko zmiany.
- **Panel pokoju domyślnym widokiem pokoju** w dashboardach bez własnego szablonu pokoju (także „Domyślny” w edytorze szablonu pokoju) i bez układu kafelków na ekranie głównym.
- **Ustawienia w integracji:** ustawienia domu każdego dashboardu (pokoje, czujniki, pralka, alarm, blokady, Guard, paliwo, energia…) i opcje karty są przechowywane w integracji Aurora One – jedno źródło dla wszystkich urządzeń; zmiana pojawia się od razu na każdym otwartym ekranie (w trakcie edycji lub w otwartym widoku – po zamknięciu). Każda zmiana zostawia kopię (20 ostatnich) z możliwością przywrócenia.
- **Ustawienia domu** (Ustawienia → Ustawienia domu, tylko administrator): edycja ustawień bez YAML – pokoje (dodawanie, usuwanie, kolejność, czujniki, termostat, automatyzacja, odtwarzacze, urządzenia z nazwami i ikonami), pogoda, bezpieczeństwo, klimat i powietrze, pralka, multimedia, urządzenia, inne; wybór encji z podpowiedziami i podglądem nazwy i stanu (ostrzeżenie, gdy encji nie ma); zakładka *Zaawansowane* z całą konfiguracją w JSON; zakładka *Kopie* z przywracaniem. Zapis chroniony przed nadpisaniem zmian z innego urządzenia.
- **Wyczyść YAML** (Ustawienia domu, gdy ustawienia są już w integracji): usuwa z kart Aurora One w YAML dashboardu przeniesione pola – zostaje samo `type` (i tryb wygaszacza); przed zmianą zapisuje kopię całej konfiguracji dashboardu, inne karty bez zmian.
- **Konfiguruj w integracji** (Urządzenia i usługi → Aurora One → Konfiguruj): wybór dashboardu, edycja całych ustawień w edytorze YAML Home Assistanta, przywrócenie kopii, usunięcie ustawień z integracji.
- **Kopie całej konfiguracji w panelu Aurora One:** okno kopii pokazuje kopie układu i ustawień domu (przywracanie każdej z nich); eksport do pliku zawiera układ i ustawienia, import przywraca oba (poprzednie trafiają do kopii).
- **Automatyczne przeniesienie z 1.x:** przy pierwszym otwarciu dashboardu przez administratora ustawienia z YAML karty trafiają do integracji (komunikat z liczbą pokoi); YAML zostaje bez zmian jako kopia. Gdy integracja nie ma jeszcze nowego API (brak restartu po aktualizacji), karta działa jak dotąd na YAML.
- **Nowe dashboardy z kreatora i kopie z panelu:** ustawienia zapisywane w integracji, w YAML dashboardu zostaje tylko `type`; usunięcie dashboardu usuwa jego ustawienia (kopie zostają).
- Szybszy start: ostatnia konfiguracja zapamiętana na urządzeniu – ekran rysuje się bez czekania na Home Assistanta.
- Wydajność (etap 1): lekkie ikony, kafelki bez zapytań kontenerowych, pomijanie zbędnych przerysowań, porządki w stylach – ekran główny na tablecie rysuje się o 30–37% szybciej, wygląd bez zmian.

## 1.0.5-beta.1 – niewydane, włączone do 2.0.0-rc.1

- Panel pokoju (sekcja Oświetlenie) i kafelek Stan: do wyboru są wszystkie światła i przełączniki pokoju – wcześniej encje z „hdmi” w nazwie (np. listwa podświetlenia za telewizorem) były pomijane i nie dało się ich dodać.
- **Nagłówek każdego widoku:** na tablecie godzina z datą i aktualna pogoda (dotknięcie – widok Pogoda); przełącznik automatyzacji widoku (np. automatyczne gaszenie świateł w pokoju), dzwonek z liczbą uwag otwierający okno powiadomień (zakładki i akcje jak na kafelku Powiadomienia) i skrót do Ustawień.
- **Menu w nagłówku we wszystkich widokach:** nazwa widoku rozwija menu – Ekran główny, Pomieszczenia (z ikonami w kolorach pokoi) i Widoki (wszystkie dostępne, także własne); bieżący zaznaczony; na tablecie w dwóch kolumnach.
- **Ukryj dock** (Ustawienia → Wygląd, osobno na każdym urządzeniu): pasek nawigacji chowa się, a treść (ekran główny i widoki) zajmuje jego miejsce; uchwyt przy lewej (tablet) albo dolnej (telefon) krawędzi wysuwa dock, który po wyborze lub kilku sekundach chowa się znowu.
- Menu w nagłówku i pasek pokoi: przejście do pokoju działa z każdego widoku (wcześniej wybór ostatnio odwiedzonego pokoju z innego widoku nic nie robił); przełącznik automatyzacji tylko w widoku pokoju, który ją ma (wcześniej pojawiał się też w innych widokach).
- Porządki w encjach otwierają się także z menu „Więcej” na telefonie (wcześniej komunikat „widok niedostępny”).
- **Porządki w encjach** (nowy widok w menu „Więcej”, tylko administrator): skan rejestru Home Assistanta i lista niedziałających encji w trzech grupach – *osierocone* (integracja już ich nie dostarcza, np. stare przeglądarki z browser_mod) do usunięcia, *niedostępne* (urządzenie nie odpowiada) do wyłączenia albo ukrycia, *integracje z błędem* (tylko informacja – encji nie należy usuwać). Grupy wg integracji / urządzenia, wyszukiwarka, zaznaczanie grup i pojedynczych encji, potwierdzenie przed każdą operacją, postęp i ponowne sprawdzenie. Nic nie dzieje się samo.

## 1.0.4 (2026-12-20) – wydanie stabilne

Zbiera wszystkie zmiany z wydań testowych 1.0.4-beta.1 … 1.0.4-beta.12 (szczegóły poniżej). Najważniejsze:

- **Widok pokoju „Panel”** z kafelkiem **Panel pokoju**: nagłówek z temperaturą / wilgotnością / dodatkowym czujnikiem i wykresem z 24 h, oświetlenie (każda lampa z jasnością i kolorem), rolety, czujniki i status z okienkami opcji urządzeń, termostat, multimedia (wszystkie odtwarzacze), pralka; wybór encji i własne nazwy na każdym kafelku; menu pokoi w nagłówku okna.
- **Pełnoekranowy alarm** (zalanie, dym, gaz, czad, syrena, centrala) na dashboardzie i wygaszaczu – dotknięcie wyłącza.
- **Harmonogram blokady urządzeń** (np. telewizora) – działa w integracji, także bez otwartego dashboardu.
- **Nowe kafelki i wyglądy:** Pasek pokoi, Światła – siatka, Sceny i tryby, Klimat i klimatyzacja (z wyglądem „Panel”), pokój „Stan” (monitorowane urządzenia, obecność, okna i drzwi), pokój „Własny” ze swobodnym rozmieszczeniem i zmianą rozmiaru elementów.
- **Jasne motywy:** czytelne kolory, tła i obramowania we wszystkich widokach i oknach (także Radio, Program TV, dock z przezroczystością).
- **Edytor:** szablony kafelków, kopie zapasowe układu, podgląd rozmiaru, wygodniejsza edycja na telefonie i ekranie dotykowym, przeciąganie kafelków w widokach z sekcjami.
- Potwierdzanie wrażliwych akcji (zamki, bramy, garaż), mój wygląd na wszystkich urządzeniach, okno pokoju z dowolnego miejsca, faza księżyca na wygaszaczu, ikona integracji, testy i galeria kafelków.

Aktualizacja z wersji 1.0.3: po instalacji zrestartuj Home Assistanta (nowy kod integracji – harmonogram blokad).

## 1.0.4-beta.12 (2026-12-19) – wydanie testowe

- Panel pokoju: własne nazwy encji na kafelkach (pole pod encją w edytorze; puste = nazwa z Home Assistanta).
- Szablon pokoju „Panel” bez górnego paska pokoi – nazwa pokoju w nagłówku okna rozwija menu pokoi (w stylu motywu, z ikonami i zaznaczonym bieżącym pokojem); wybór przełącza pokój.
- Edytor na telefonie: stronę da się przewinąć do samego końca nad panelem edytora (bez chowania panelu).
- Panel pokoju: wybór encji na każdym kafelku, osobno dla każdego pokoju (edytor → kafelek → „Encje na kafelku”): oświetlenie, rolety, multimedia i czujniki – zaznaczanie i kolejność przeciąganiem; termostat, pralka i dodatkowy czujnik nagłówka – wybór z listy; „Wróć do automatycznego wyboru”. Rolety: kilka wybranych rolet na jednym kafelku. Czujniki i status: dowolne czujniki (CO₂, PM2.5, moc, bateria i inne).
- Panel pokoju – nagłówek: dodatkowy czujnik z wykresem (domyślnie natężenie światła; w edytorze do wyboru moc, energia, CO₂, PM2.5, VOC, hałas, ciśnienie albo konkretny czujnik) – kolejny przycisk obok temperatury i wilgotności, a w pokoju bez tych czujników główna wartość i wykres.
- Panel pokoju – multimedia: wszystkie odtwarzacze pokoju; wybrany z pełnym sterowaniem, pozostałe w krótkich wierszach (odtwórz/pauza, zasilanie, dotknięcie – wybór).
- Panel pokoju – czujniki i status: natężenie światła (lx); dotknięcie urządzenia z dodatkowymi opcjami otwiera okienko opcji: wentylator / oczyszczacz (prędkość, tryby, oscylacja, kierunek), nawilżacz (wilgotność, tryby), podgrzewacz wody (temperatura, tryb pracy), odkurzacz (start, pauza, stop, do stacji, znajdź, moc ssania), roleta (pozycja), odtwarzacz (sterowanie, głośność, źródło, tryb dźwięku); światła i klimat w swoich oknach.
- Panel pokoju – nagłówek: przełącznik temperatura / wilgotność (duża wartość, min/max i wykres z 24 h w kolorze wartości); czujnik ruchu tylko w sekcji „Czujniki i status”.
- Panel pokoju – oświetlenie: każda lampa pokoju osobno – włącz/wyłącz, suwak jasności (gdy lampa ma ściemnianie) i przycisk koloru i barwy bieli (gdy lampa je ma); licznik włączonych; na telefonie suwak pod nazwą lampy.
- Panel pokoju: rolety i multimedia wykrywane także z obszaru HA pokoju; nowa sekcja **Pralka** (faza, czas do końca, pasek postępu, „czeka na wyjęcie”) – pralka z konfiguracji albo z obszaru HA pokoju.

## 1.0.4-beta.11 (2026-12-19) – wydanie testowe

- Pralka: gdy w konfiguracji nie wskazano pokoju pralki, pokój wykrywa się sam (obszar HA pralki, inaczej łazienka) – sekcja Pralka w widoku pokoju i przejście z powiadomień działają bez dodatkowego ustawienia.
- **Nowy szablon pokoju „Panel”** (tablet i telefon) z nowym kafelkiem **Panel pokoju**: nagłówek z ikoną pokoju, ruchem i oknami, dużą temperaturą, wilgotnością z trendem, min/max i wygładzonym wykresem z 24 h; oświetlenie – przełącznik wszystkich świateł, główna lampa z suwakiem jasności, pozostałe światła i sceny pokoju; rolety – pozycja, góra/stop/dół i 100/80/50%; czujniki i status – ruch z czasem, okna, drzwi, klimat, oczyszczacz i inne; termostat – temperatura, cel, tryb, w górę/w dół; multimedia – okładka, sterowanie, głośność i źródła (Spotify, Netflix…). Sekcje, których pokój nie ma, nie pokazują się. Sekcje można też dodawać pojedynczo z katalogu („Panel pokoju”). Szablon wybierasz w edytorze szablonu pokoju: Układ szablonu → Panel.
- Jasny motyw – Szkoła, Frekwencja: bez szarego kwadratu (przyciętej poświaty) za wskaźnikiem kołowym.
- **Pełnoekranowy alarm:** gdy zadziała czujnik zalania, dymu, gazu lub czadu, włączy się syrena albo centrala alarmu zostanie wyzwolona, cały ekran – dashboard i wygaszacz – zmienia się w czerwony alarm z nazwą czujnika, pomieszczeniem i godziną. Dotknięcie w dowolnym miejscu wyłącza alarm: chowa go na wszystkich urządzeniach (konto administratora), wyłącza włączone syreny i opcjonalnie uruchamia wybrany skrypt. Ustawienia (włącz/wyłącz, skrypt, próbny alarm) w edytorze – ustawienia całego dashboardu.
- Edytor na ekranie dotykowym: listy z przeciąganiem (np. monitorowane urządzenia kafelka „Stan”) dają się przewijać palcem – kolejność zmienia się, przeciągając za uchwyt ⠿; lista monitorowanych urządzeń pokazuje się w całości.
- Kafelek pokoju „Stan”: do monitorowania dostępne wszystkie urządzenia pokoju z dwoma stanami – także czujniki (dym, zalanie, gaz i inne), nawilżacze, podgrzewacze wody, zawory, syreny, alarmy i przełączniki pomocnicze, z pasującymi ikonami.
- Jasny motyw – wszystkie widoki i okna: półprzezroczyste białe tła i obramowania (przyciski, kafelki godzin, etykiety, listy) dostają w trybie jasnym ciemny odpowiednik, więc są widoczne; kolejne kolory stanu przyciemnione.
- Jasny motyw – Powietrze: widoczny tor wskaźnika jakości powietrza. Material You: ikona okna harmonogramu czytelna.
- Jasny motyw – Radio: nazwy stacji, kategorie, wyszukiwarka i „Nic nie gra” czytelne (ciemny tekst niezależnie od motywu Home Assistanta, wcześniej białe na białym).
- Jasny motyw – Multimedia: blokady urządzeń, odtwarzacze i „Dom na TV” mają obramowanie i delikatne tło (wcześniej białe na białym).
- Jasny motyw – dock z przezroczystością: ikony w kolorze tekstu, wyraźne na jasnym szkle (wcześniej blade).
- Okno harmonogramu blokady w kolorze akcentu motywu zamiast złotego.
- Edytor na telefonie: lista monitorowanych urządzeń kafelka pokoju „Stan” pokazuje się w całości (bez osobnego, małego okienka z przewijaniem), nazwy urządzeń krótsze – bez nazwy urządzenia.

## 1.0.4-beta.10 (2026-12-17) – wydanie testowe

- **Harmonogram blokady urządzeń (np. telewizora):** w widoku Multimedia pod każdą blokadą „Ustaw harmonogram” – dni tygodnia i godziny od–do (kilka przedziałów, przez północ też). O początku przedziału blokada się włącza, o końcu wyłącza; ręczna zmiana obowiązuje do następnej pory z harmonogramu. Harmonogram działa w integracji Aurora One w Home Assistancie – także gdy żaden dashboard nie jest otwarty. Ustawia go administrator.
- **Jasne motywy – czytelność we wszystkich widokach:** kolory stanu zaprojektowane pod ciemne tło (zielony „Dobre” / „online”, żółty ostrzeżeń i baterii, błękitny wilgotności, pomarańczowy, turkusowy) mają w trybie jasnym ciemniejsze, czytelne odpowiedniki; Program TV ma w trybie jasnym ciemny tekst niezależnie od motywu Home Assistanta (wcześniej nazwy kanałów były białe na białym). Sprawdzone narzędziem `tools/contrast.py` w każdym widoku.
- Edytor: przewijane listy w panelu (np. monitorowane urządzenia, encje, światła) nie wracają już na górę po zaznaczeniu pozycji.
- Pokój „Stan”: kolejność ikon monitorowanych urządzeń ustawiasz, przeciągając wiersze listy za ⠿.
- **Pokój „Stan” – nowy wygląd:** ikona pokoju, wartości z pełną jednostką (np. „22,4 °C”, „58 %”) obok siebie w zaokrąglonym polu z delikatnym tłem (jaśniejszym w trybie ciemnym, ciemniejszym w jasnym), a pod nimi **ikony monitorowanych urządzeń widoczne cały czas** – kolorowa, gdy urządzenie jest aktywne (świeci, grzeje, gra, otwarte, wykryto ruch), szara, gdy nie. W edytorze wybierasz, które urządzenia monitorować (podpowiadane z pokoju i jego obszaru), czy pokazać ikonę pokoju oraz co otwiera dotknięcie: okno pokoju albo cały widok pokoju.
- Widok pokoju „Panel”: dwie równe kolumny (po lewej światła, multimedia i temperatura, po prawej stan pokoju, klimat, zasłony i wilgotność) – pokój bez klimatyzacji czy zasłon nie zostawia pustej połowy, wykresy stoją obok siebie; sekcja świateł i zasłon dopasowuje wysokość do liczby urządzeń w pokoju; doszedł wykres wilgotności (24 h); zamiast klikalnego kafelka ze stanem – sekcja „Stan pokoju” (temperatura, wilgotność, obecność).
- Kafelek pokoju „Stan” w widoku własnego pokoju nie otwiera już okna tego samego pokoju.

## 1.0.4-beta.9 (2026-12-16) – wydanie testowe

- **Widok pokoju – nowy układ „Panel”:** przy edycji wspólnego szablonu pokoju wybór „Sekcje” (dotychczasowy) albo „Panel”: pasek pokoi u góry, duże przyciski świateł, panel klimatu, zasłony i rolety, multimedia, stan pokoju i wykres temperatury. Każdy pokój pokazuje w nim swoje encje, a kafelki, których pokój nie ma, znikają.
- Widoki z sekcjami (pokoje, gotowe widoki): zwykłe kafelki mają wysokość z siatki jak na ekranie głównym (wcześniej rozciągały się, np. obraz multimediów).
- Edytor – widoki pokoi i inne widoki z sekcjami (tablet, komputer): kafelek da się przeciągnąć w dowolne miejsce, także z dołu na samą górę – wstawia się tam, a pozostałe zjeżdżają niżej (wcześniej trafiał w najbliższe wolne miejsce albo zamieniał się z innym kafelkiem).

## 1.0.4-beta.8 (2026-12-16) – wydanie testowe

- **Dla współtwórców:** zasady nowego kafelka (`docs/STANDARD-KAFELKA.md`), formularze zgłoszeń błędów i pomysłów, polityka bezpieczeństwa (`SECURITY.md`).
- **Galeria kafelków:** nowa strona `docs/kafelki.md` ze zdjęciem każdego kafelka (zmyślone dane z dema), link w README; zdjęcia generuje narzędzie `tools/gallery.py`.
- Zegar z pogodą: godzina nie jest już ucinana z lewej (opis pogody skracany wielokropkiem), większy rozmiar minimalny zegara z pogodą.
- Baner: szerszy rozmiar minimalny – przycisk motywu nie nachodzi na opis pogody. Media: w niskim kafelku przyciski (włączanie, poprzedni, następny) znów widoczne. Światła: lista znów się przewija (reguła motywu ją wyłączała). Wykres: napis „Wczytuję wykres…” nie wychodzi poza kafelek, wartości min / max / teraz przechodzą do nowej linii.
- **Mój wygląd na wszystkich urządzeniach:** w Ustawieniach (karta Motyw) nowy przełącznik – motyw, jasny / ciemny i kolory akcentu zapisują się na koncie użytkownika Home Assistanta i są stosowane na każdym urządzeniu, na którym jest zalogowany. Domyślnie wyłączony (wygląd jak dotąd osobno dla każdego urządzenia).
- **Potwierdzanie wrażliwych akcji:** odblokowanie lub otwarcie zamka oraz otwarcie bramy i garażu (z każdego kafelka i okna) najpierw pyta „Odblokować: Zamek?” – Anuluj / Odblokuj. Domyślnie włączone; wyłączysz w edytorze (bez zaznaczonego kafelka): „Potwierdzaj otwieranie zamków, bram i garażu”.
- **Okno pokoju z dowolnego miejsca:** nowa akcja kafelka „okno pokoju” (Akcje → Dotknięcie / Przytrzymanie, z wyborem pokoju) oraz adres `#pokoj-<id>` (np. `#pokoj-salon`) – otwiera okno pokoju z przycisku Home Assistanta, tagu NFC albo nawigacji Browser Mod.
- **Testy:** nowy test „dymny” (`tools/smoke`) rysuje każdy typ kafelka na tablecie i telefonie także z encjami niedostępnymi i nieistniejącymi; GitHub uruchamia go przy każdej zmianie, a przy wydaniu dodatkowo sprawdza zgodność wersji w manifeście, karcie i CHANGELOG z tagiem.
- Pokój „Stan”: **okna i drzwi** (czujniki okien, drzwi i bramy garażowej z konfiguracji pokoju i z obszaru w Home Assistancie) – na kafelku pomarańczowa ikona otwartego okna / drzwi, w oknie pokoju sekcja „Okna i drzwi” ze stanem i czasem („otwarte · od 15 min”).
- **Poprawki z audytu czytelności kafelków** (nowe narzędzie `tools/audit.py` sprawdza wszystkie typy kafelków w rozmiarze minimalnym i większym na tablecie i telefonie: elementy poza kafelkiem, ucięty tekst, nakładanie się):
  - „Pokoje (wszystkie)”, Aurora Guard i Światła: listy dłuższe niż kafelek znów się przewijają (ogólna reguła ucinała je bez przewijania).
  - Baner: na telefonie najmniej cała szerokość i wyższy (pogoda nie jest ucinana), na tablecie szerszy (przycisk motywu nie zasłania opisu pogody).
  - Pokój „Stan” i „Klasyczny”: wyższy rozmiar minimalny (rząd ikon i nazwa nie są ucinane).
  - Media: w niższym kafelku nazwa odtwarzacza chowa się wcześniej, a przyciski wcześniej przechodzą do jednego rzędu – nie wychodzą poza kafelek.
  - Wykres: wartości min / max / teraz nie łamią się na dwie linie.
- Pokój „Stan”: czujniki obecności i ruchu (z konfiguracji pokoju i z jego obszaru w Home Assistancie) – na kafelku ikona osoby / ruchu, gdy coś wykrywają; w oknie pokoju sekcja „Obecność i ruch” z każdym czujnikiem i czasem od ostatniej zmiany (np. „brak ruchu · od 12 min”).
- Edytor – kopiowanie układu z innego urządzenia: oprócz położenia i rozmiaru kopiowane są też ustawienia kafelków zapisane osobno dla urządzenia źródłowego (Treść, Styl, Akcje, Widoczność – np. wygląd pokoju „Stan”) oraz położenie i rozmiar elementów pokoju „Własny”. Wcześniej kafelki zostawały z ustawieniami docelowego urządzenia.
- Pokój „Stan”: włączony telewizor lub dekoder z uruchomioną aplikacją (Android TV zgłasza stan „on”, nie „gra”) jest pokazywany jako grający – ikona telewizora na kafelku. Edytor: w wyglądzie „Stan” nie pojawiają się już wybór encji i swobodne rozmieszczenie (są tylko w wyglądzie „Własny”).
- **Pokój – nowy wygląd „Stan”:** mały kafelek (od 4×4 na telefonie) z nazwą, obecnością, temperaturą i wilgotnością oraz ikonami stanu: ile świateł świeci, tryb klimatu, co gra, otwarte zasłony. Dotknięcie otwiera **okno pokoju** (na telefonie wysuwane od dołu) ze sterowaniem: światła (dotknięcie wł./wył., przytrzymanie – okienko światła), klimat (−/+, zasilanie), zasłony i rolety (▲ ■ ▼), multimedia (zasilanie, odtwarzanie) oraz przyciskiem „Otwórz pokój”. Na kafelku wybierasz najwyżej 2 wartości (duża i mała obok), np. temperaturę i wilgotność albo natężenie światła – podpowiadane czujniki z tego pokoju (domyślnie temperatura i wilgotność pokoju).
- **Edytor na komputerze – podgląd tabletu i komputera:** wypełnia dostępne miejsce w edytorze (do 1,6×), nigdy nie jest mniejszy niż dotąd.
- Edytor na telefonie: kafelki projektowane na pół ekranu (np. pokoje) zawsze dają się zwęzić do połowy szerokości (4 kolumny), także na węższych telefonach (ok. 360 px) – wcześniej najmniejsza szerokość wynosiła tam 5 kolumn.

## 1.0.4-beta.7 (2026-12-16) – wydanie testowe

- **Edytor – podgląd rozmiaru kafelka:** przy przesuwaniu i zmianie rozmiaru kafelka pływające okienko pokazuje jego nazwę, rozmiar w kratkach, wymiary w px oraz kolumnę i wiersz (przy przesuwaniu – miejsce, w które kafelek trafi).
- **Pokój „Własny” – wygodniejsza edycja:** element łapie się od razu, także gdy kafelek nie jest zaznaczony, i zawsze ten najmniejszy pod kursorem (zamiast całego kafelka albo sąsiedniego elementu); puste miejsce kafelka przesuwa cały kafelek. **Rozmiar kółkiem myszy:** przytrzymaj element lewym przyciskiem i kręć kółkiem (róg nadal działa). Podczas trzymania pływające okienko pokazuje nazwę elementu, jego rozmiar w procentach, wymiary w px i położenie.
- Pokój „Własny”: liczby w miejscu „obok dużej” (np. wilgotność) pokazują samą wartość z jednostką, bez podpisu.
- **Edytor na komputerze – podgląd telefonu:** telefon jest wyświetlany w większej skali (do 1,35×) i na całą wysokość edytora zamiast małej ramki 390×844; szerokość zostaje telefoniczna, więc układ kafelków się nie zmienia.
- **Baner:** przy pogodzie z prognozą można wybrać własny czujnik temperatury i wilgotności (jak w kafelku Pogoda) – baner pokazuje wtedy jego wartość zamiast temperatury z encji pogody.

## 1.0.4-beta.6 (2026-12-15) – wydanie testowe

- **Pokój „Własny” – rozmiar elementów:** przy swobodnym rozmieszczeniu każdy element (nazwa, ikona pokoju, encja) można powiększyć lub zmniejszyć, ciągnąc za jego prawy dolny róg w edytorze (0,4–3×, najwyżej do krawędzi kafelka); rozmiar zapisuje się osobno dla telefonu, tabletu i komputera.
- **Kafelek Paliwa:** przy każdym paliwie strzałka i różnica od wczoraj (▲ zdrożało / ▼ staniało, z historii Home Assistanta), pod ceną cena na jutro ze zmianą (gdy ogłoszona) oraz czas pobrania danych („Dane: dziś 21:07”). To samo w zakładce **Paliwa** w Powiadomieniach (wspólny wygląd z kafelkiem). Naprawiony kierunek zmiany w obu miejscach – wcześniej tańsze jutro pokazywało się jako „drożej”.
- Ikony pogody nocą: częściowe zachmurzenie pokazuje księżyc za chmurą zamiast słońca (wygaszacz, baner, kafelek Pogoda, widok pogody), także w prognozie godzinowej dla godzin po zachodzie słońca; prognoza dzienna bez zmian.

## 1.0.4-beta.5 (2026-12-15) – wydanie testowe

- **Media:** w szerokim, niskim kafelku przyciski sterowania są z prawej strony (na wąskim i wysokim – pod tytułem jak dotąd); w edytorze można to wymusić („Przyciski sterowania”: z prawej / pod tytułem). Nowy opcjonalny **przycisk włączania** (podświetlony, gdy odtwarzacz jest włączony).
- **Pokój „Własny” – swobodne rozmieszczenie:** nowa opcja w edytorze; nazwę pokoju, ikonę i każdą encję przeciągasz w dowolne miejsce zaznaczonego kafelka. Miejsca zapisują się osobno dla telefonu, tabletu i komputera, przycisk „Ułóż od nowa na tym urządzeniu” przywraca domyślne.
- **Kafelek pokoju (kafelkowy):** większe ikony i przyciski, rosnące razem z kafelkiem; na szerokim kafelku ikona pokoju stoi obok temperatury, a klimat i to, co gra, mieszczą się razem w dolnym rzędzie.
- **Media:** większe przyciski sterowania; gdy odtwarzacz jest wyłączony, „poprzedni / następny” są ukryte; w wąskim kafelku z przyciskiem włączania obrazek ustępuje miejsca tytułowi.
- Klimat i klimatyzacja – panel: zakres temperatur (np. 21–24°) nie nachodzi już na przycisk „+”.
- Kafelek pokoju: wiersze, które nie mieszczą się w kafelku (światła, klimat, media, zasłony), są ukrywane zamiast ucinane; przyciski −/+ klimatu stoją przy temperaturze, a nie pod ikoną pokoju; klimatyzator w trybie auto pokazuje zakres (np. 21–24°) zamiast „heat_cool”.

## 1.0.4-beta.4 (2026-12-15) – wydanie testowe

- **Ikona integracji:** Aurora One ma własną ikonę (jasną i ciemną) – widoczną w Home Assistancie (Urządzenia i usługi, Integracje) i w HACS.

## 1.0.4-beta.3 (2026-12-15) – wydanie testowe

- **Wygaszacz – faza księżyca:** księżyc w animacji pogody pokazuje aktualną fazę (sierp, kwadra, pełnia), a jego poświata słabnie wraz z oświetleniem; przy nowiu księżyca nie ma. Pojawia się jak dotąd tylko nocą przy bezchmurnym niebie lub małym zachmurzeniu.
- **Nowy kafelek „Pasek pokoi”:** przewijany pasek przycisków ze wszystkimi pokojami (opcjonalnie z ikonami i bez wybranych pokoi); bieżący pokój podświetlony, dotknięcie przełącza widok pokoju bez cofania. Do umieszczenia u góry widoku pokoju.
- **Nowy kafelek „Światła – siatka”:** duże przyciski świateł (ikona, nazwa, jasność), podświetlone w kolorze światła; dotknięcie przełącza, przytrzymanie otwiera okienko światła; własne nazwy i kolejność przeciąganiem.
- **Klimat i klimatyzacja – wygląd „Panel”:** temperatura w pokoju, duża temperatura zadana z −/+, przycisk zasilania i przyciski trybów (chłodzenie, grzanie, auto, osuszanie, wentylator) bezpośrednio na kafelku.
- Nazwy encji w nowych kafelkach (także w panelu klimatyzacji) i w „Zasłonach i bramach” bez nazwy urządzenia (jak w Home Assistancie).
- Automatyczne listy (odkurzacze, odtwarzacze w kafelku Media, światła, minutniki, domownicy, zapasowa encja pogody) pomijają encje ukryte w Home Assistancie – np. urządzenia testowe nie pojawiają się na dashboardzie. Encja wskazana w kafelku wprost działa zawsze, także ukryta.
- Kafelek Pogoda z wybraną encją pokazuje jej temperaturę i wilgotność (wcześniej przy encji takiej jak w konfiguracji brał czujniki zewnętrzne z konfiguracji).
- Pokój „Własny”: nazwy encji bez nazwy urządzenia (np. „Wilgotność” zamiast „Czujnik salon Wilgotność”), jak w Home Assistancie.

## 1.0.4-beta.2 (2026-12-14) – wydanie testowe

- **Klimatyzacja w kafelku „Klimat i klimatyzacja”** (dawniej „Sterowanie klimatem”): tryby chłodzenie, grzanie, auto, osuszanie i wentylator z ikonami i kolorami (kolor wg tego, co urządzenie robi teraz); na kafelku nazwa trybu, temperatura zadana albo zakres od–do (tryb auto – przeciągnięcie przesuwa cały zakres), w osuszaniu docelowa wilgotność. Dotknięcie wyłącza, a ponowne włącza w ostatnio używanym trybie. Krok temperatury wg urządzenia (np. 1°). Okienko po przytrzymaniu: −/+ temperatury (albo osobno od i do), wilgotność docelowa, tryby z ikonami, presety, siła wentylatora, nawiew pionowy i poziomy.

## 1.0.4-beta.1 (2026-12-14) – wydanie testowe

- **Szablony kafelków:** w panelu kafelka „Zapisz jako szablon” zapamiętuje kafelek z treścią, stylem, akcjami, widocznością i rozmiarem; szablony są w „Dodaj kafelek → Moje szablony” na każdym dashboardzie (wstawienie jednym dotknięciem, usuwanie przyciskiem ✕).
- **Kopie zapasowe układu:** każdy zapis układu tworzy kopię poprzedniej wersji (10 ostatnich na dashboard). W panelu Aurora One przycisk „Kopie zapasowe” przy dashboardzie: lista kopii z datą, przywracanie (z potwierdzeniem; bieżący układ trafia przedtem do kopii), eksport układu do pliku JSON i import z pliku.
- **Nowy kafelek „Sceny i tryby” (grupa Sterowanie):** przyciski scen, skryptów, przycisków i trybów (`input_boolean`); podświetlona ostatnio uruchomiona scena (do 6 godzin), działający skrypt albo włączony tryb; opcjonalne potwierdzenie drugim dotknięciem; własne krótkie nazwy i kolejność przeciąganiem.
- **Nowy kafelek „Sterowanie klimatem” (grupa Sterowanie):** termostat – przeciągnięcie w lewo / prawo zmienia temperaturę zadaną (co 0,5°), dotknięcie włącza / wyłącza, przytrzymanie otwiera okienko z −/+, trybami, presetami i wentylatorem; kolor paska wg stanu (grzanie / chłodzenie); kompaktowy na telefonie.
- **Sterowanie światłem – grupy świateł:** dla grupy (`light.*` z listą świateł) okienko po przytrzymaniu pokazuje każde światło z grupy z włącznikiem, jasnością i suwakiem; dotknięcie nazwy otwiera ustawienia tego światła.
- **Powiadomienia z akcjami:** przy części wpisów szybka akcja – „Wyłącz” (włączone TV, oczyszczacz), „Pauza” (muzyka), „Do bazy” (odkurzacz), „Włącz oczyszczacz” (zła jakość powietrza); każdy wpis można odłożyć na godzinę (na danym urządzeniu).
- **Przejścia między widokami:** sekcje otwieranego widoku pojawiają się kolejno z delikatnym wysunięciem, a ekran główny wraca płynnie po zamknięciu widoku; w trybie lekkim i przy ograniczonym ruchu animacje są wyłączone.
- **README:** zrzuty ekranu i animowany GIF (motywy Pulse, Studio, Material You i nowe kafelki – na zmyślonych danych), angielska wersja README (`README.en.md`) z przełącznikiem języka, opis wszystkich kafelków w tabeli rozmiarów (z nowymi kafelkami i ich najmniejszym czytelnym rozmiarem).
- Kafelek Wstęga domu: ikony kategorii są po prawej stronie wstęgi (pod opisem uwag), a nie dookoła niej; gdy kafelek jest tak mały, że mieści się tylko wstęga, opis znika, a ikony stają dookoła wstęgi. Najmniejszy czytelny rozmiar zmniejszony do 120×120 px.
- Kafelek pokoju w wyglądzie „Własny” ma własny najmniejszy czytelny rozmiar (170×100 px).

## 1.0.3 (2026-12-14)

- **Edytor – wybór ikon kafelka (Styl → Ikony):** zakładka Styl pokazuje ikony widoczne w zaznaczonym kafelku; każdą można zamienić na inną z wyszukiwarki ikon albo przywrócić oryginalną. Działa dla wszystkich kafelków z ikonami (także w widokach), a jak reszta ustawień – osobno dla telefonu, tabletu i komputera lub wspólnie dla wszystkich urządzeń.
- **Nowy kafelek „Sterowanie światłem” (grupa Sterowanie):** jedno światło na kafelek. Przeciągnięcie palcem w lewo / prawo zmienia jasność (tło kafelka wypełnia się w kolorze światła do poziomu jasności), krótkie dotknięcie włącza / wyłącza, a przytrzymanie otwiera okienko światła w stylu dashboardu z opcjami, które dana encja obsługuje: włącznik, jasność, barwa bieli (suwak i ciepła / neutralna / zimna), kolor (suwak barwy i gotowe kolory), efekty oraz „Więcej ustawień” (pełne okno Home Assistanta). Gdy światło obsługuje kolory, na końcu paska jest ikona przełączająca tryb jasność / kolor – w trybie koloru pasek pokazuje tęczę ze znacznikiem, a przeciągnięcie zmienia barwę. Na kafelku: ikona, jasność w % i nazwa – własną nazwę i ikonę ustawisz w edytorze. Przewijanie strony w pionie działa normalnie. Na telefonie i na niskich kafelkach układ jest kompaktowy (ikona, nazwa i jasność w jednym rzędzie); nowy kafelek na telefonie ma pół szerokości ekranu.
- **Kafelek pokoju – wygląd „Własny” (Styl → Wygląd kafelka):** domyślnie tylko nazwa pomieszczenia, a wszystko inne dodajesz sam (Treść → Encje na kafelku): temperaturę, światła, czujnik obecności („ktoś jest / pusto” przy nazwie) itd. Każda encja ma swoje miejsce: u góry przy nazwie, duża wartość, obok dużej albo rząd na dole; domyślnie pierwsza wartość liczbowa jest duża, druga obok niej, czujnik obecności u góry, a przełączniki i pozostałe encje w rzędzie na dole. Przełączniki w rzędzie i u góry są samą ikoną, liczby – wartością z jednostką; rozmiary dopasowują się do kafelka na każdym urządzeniu. Ikonę pomieszczenia w tle można włączyć lub wyłączyć (domyślnie wyłączona). Encje z obszaru Home Assistanta przypisanego do pomieszczenia są na liście rozwijanej pogrupowanej wg rodzaju (światła, przełączniki, czujniki…); dowolną inną encję dodasz z wyszukiwarki. Światła i przełączniki przełącza się dotknięciem, pozostałe encje otwierają szczegóły. Kolejność encji zmienia się, przeciągając wiersz na liście w edytorze. Własne encje są dostępne tylko w tym wyglądzie.
- **Wybór encji pogody – baner, kafelek Pogoda i wygaszacz:** pogoda na banerze (temperatura, wilgotność, stan, prognoza godzinowa i animacja w tle) może pochodzić z dowolnej encji `weather.*` (Treść → Encja pogody); bez wyboru – jak dotąd z ustawień dashboardu. Kafelek Pogoda z wybraną encją ma teraz także jej animację i prognozę (godzinową lub dzienną). Wygaszacz: animacja pogody w tle idzie za encją wybraną w edytorze (Encja pogody animacji), a w trybie automatycznym – za encją banera / kafelka pogody na wygaszaczu.
- **Widok Pogoda – własna encja pogody i ostrzeżenia:** w edytorze, po zaznaczeniu widoku Pogoda (albo własnego widoku z sekcjami pogody), można wybrać encję pogody i osobno czujnik ostrzeżeń pogodowych (np. IMGW dla innego województwa); wszystkie sekcje pogody w tym widoku (pogoda teraz z animacją, prognoza godzinowa i dzienna, słońce, ostrzeżenia) pokażą te dane. Pojedynczy kafelek sekcji pogody może mieć własną encję i ostrzeżenia – np. dwie lokalizacje w jednym widoku albo drugi widok pogody z inną encją.
- Dashboard utworzony w trybie swobodnym dostaje od razu pierwszą działającą encję pogody i czujnik ostrzeżeń; gdy w konfiguracji brak encji pogody, karta używa pierwszej dostępnej (wcześniej pogoda była pusta).
- Kafelek pokoju: ikona pomieszczenia w tle jest wyśrodkowana w swoim kwadracie i ma właściwy rozmiar (wcześniej była mniejsza i przesunięta do lewego górnego rogu).
- Edytor na telefonie: zmiana szerokości i wysokości kafelka działa także, gdy obok lub pod nim są inne kafelki – sąsiednie kafelki zjeżdżają w dół (przyciski w panelu i uchwyty na krawędziach); wcześniej powiększenie było blokowane komunikatem „Brak miejsca”.
- Motyw Material You: przełączniki (m.in. w kafelku Światła) – kropka jest na środku wysokości paska, a po włączeniu dochodzi do prawej krawędzi i lekko się powiększa, jak w Material You.
- Edytor na telefonie: okno wyboru ikony reaguje na dotyk (wcześniej dotyk przechodził do dashboardu pod spodem).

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

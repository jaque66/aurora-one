<p align="center">
  <img src="docs/banner.jpg" alt="Aurora One – jeden dashboard w trzech motywach: Pulse, Studio i Material You" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Marketplace-niestandardowe_repozytorium-41BDF5.svg?style=for-the-badge" alt="Marketplace – niestandardowe repozytorium">
  <a href="https://github.com/jaque66/aurora-one/releases"><img src="https://img.shields.io/github/v/release/jaque66/aurora-one?style=for-the-badge&color=7aa8ff" alt="Wydanie"></a>
  <img src="https://img.shields.io/badge/Home%20Assistant-2024.7%2B-18BCF2?style=for-the-badge&logo=homeassistant&logoColor=white" alt="Home Assistant 2024.7+">
  <a href="https://github.com/jaque66/aurora-one/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/jaque66/aurora-one/validate.yml?style=for-the-badge&label=walidacja" alt="Walidacja"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/jaque66/aurora-one?style=for-the-badge&color=5ee7c8" alt="Licencja MIT"></a>
  <img src="https://img.shields.io/badge/j%C4%99zyk-polski%20%7C%20English-b48cff?style=for-the-badge" alt="Język: polski, English">
</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=jaque66&repository=aurora-one&category=integration"><img src="https://my.home-assistant.io/badges/marketplace_repository.svg" alt="Otwórz w Marketplace"></a>
  <a href="https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora_one"><img src="https://my.home-assistant.io/badges/config_flow_start.svg" alt="Dodaj integrację"></a>
</p>

<p align="center"><a href="https://jaque66.github.io/aurora-demo/"><b>▶ Otwórz interaktywne demo</b></a><br><sub>pełny dashboard w przeglądarce, na zmyślonym domu – bez instalacji</sub></p>

<p align="center"><b>🇵🇱 Polski</b> · <a href="README.en.md">🇬🇧 English</a></p>

**Aurora One** to kafelkowy dashboard dla Home Assistanta: jeden ekran z kafelków dla telefonu, tabletu i komputera, trzy motywy (Pulse, Studio, Material You), wbudowany edytor, kreator, który sam układa dashboard z obszarów HA, oraz wygaszacz z animowaną pogodą. Integracja dodaje do paska bocznego panel **Aurora One**, w którym tworzysz dashboardy i nimi zarządzasz – bez YAML-a i bez ręcznego dodawania zasobów Lovelace.

> 🇬🇧 *Aurora One is a tile-based Home Assistant dashboard (phone, tablet, desktop) with three themes, a built-in editor, a setup wizard that builds the dashboard from your HA areas and an animated weather screensaver. **The interface is available in English and Polish** – it follows your Home Assistant profile language and can be switched per device in the dashboard Settings (Language / Język).* → **[English README](README.en.md)**

---

## 📸 Zrzuty ekranu

<p align="center"><a href="https://jaque66.github.io/aurora-demo/"><img src="docs/aurora-one.gif" alt="Aurora One – motywy Pulse, Studio i Material You oraz widoki" width="100%"></a></p>

| | | |
|---|---|---|
| <img src="docs/screens/pulse.jpg" alt="Pulse"><br>**Pulse** | <img src="docs/screens/studio.jpg" alt="Studio"><br>**Studio** | <img src="docs/screens/material-you.jpg" alt="Material You"><br>**Material You** |
| <img src="docs/screens/cameras.jpg" alt="Kamery"><br>**Kamery** – obraz odświeżany co sekundę | <img src="docs/screens/energy.jpg" alt="Energia"><br>**Energia** – przepływ prądu i koszty urządzeń | <img src="docs/screens/people.jpg" alt="Osoby"><br>**Osoby** – mapa i obecność |
| <img src="docs/screens/room.jpg" alt="Pokój"><br>**Pokój** – wszystkie urządzenia pomieszczenia | <img src="docs/screens/radio.jpg" alt="Radio"><br>**Radio** – z integracją Radio Aurora | <img src="docs/screens/kid.jpg" alt="Ekran dziecka"><br>**Ekran dziecka** – obowiązki, punkty i lekcje |

<sub>Zrzuty z wersji 2.4 na zmyślonych danych – to samo zobaczysz w <a href="https://jaque66.github.io/aurora-demo/">demie</a>.</sub>

---

## ✨ Co potrafi

| | |
|---|---|
| 🎨 **Trzy motywy** | **Pulse** – ciemne szkło i zorza (zestawy kolorów), **Studio** – jasne lub ciemne karty, **Material You** – płaskie karty w kolorze akcentu (także z motywu HA). Do tego **Zima**, **Święta** i **Własny** – Twój akcent, tło i kafelki dla trybu jasnego i ciemnego, z automatyczną kontrolą czytelności oraz eksportem i importem. Każde urządzenie może mieć swój motyw. **Tło z grafiką**: każdy motyw ma własny zestaw gotowych grafik, do tego własny obraz (z urządzenia lub z Multimediów HA, zmniejszany automatycznie), przyciemnienie, rozmycie i krycie kafelków – osobno na każdym urządzeniu, jak motyw. |
| 🧩 **Kafelki** | ponad 30 typów: baner z żywym domkiem, Pulsem domu lub Wstęgą, zegar, pogoda, pokoje (pojedynczo lub wszystkie), światła, zasłony, termostat, odkurzacz, powietrze, energia, domownicy, encja / przycisk / suwak, alarm, minutniki, media (aktualnie grający odtwarzacz), kamera, powiadomienia, kalendarz, lista zadań, wskaźnik, wykres, szkoła, ceny paliw, Aurora Guard, tekst, **animowane logo**, **Wstęga domu**, **sterowanie światłem** (jasność i kolor gestem, grupy świateł od 1.0.4), **klimat i klimatyzacja** (temperatura gestem, tryby klimatyzacji, od 1.0.4), **sceny i tryby** (od 1.0.4), **pokój z własnymi encjami**. Szczegóły w tabeli niżej. |
| 📐 **Swobodny układ** | siatka 48×32 na tablecie i komputerze, 8 kolumn na telefonie; osobny układ dla każdego urządzenia, kopiowanie układu między urządzeniami. |
| ❓ **Dlaczego?** | po dłuższym przytrzymaniu urządzenia (światło, multimedia, termostat, roleta…) widać w jego oknie, co je ostatnio włączyło lub wyłączyło: automatyzacja, skrypt, osoba, asystent albo samo urządzenie; do tego wcześniejsze zmiany z 3 dni (z dziennika Home Assistanta) |
| ✏️ **Wbudowany edytor** | przycisk **Edytuj** (administrator): podgląd urządzenia na żywo, przeciąganie i zmiana rozmiaru, strzałki, styl kafelka (tło, ramka, cień, zaokrąglenie, rozmiar treści i nagłówka), akcje dotknięcia i przytrzymania, widoczność dla użytkowników / wg stanu encji, cofanie. Na tablecie i telefonie edycja bezpośrednio na dashboardzie (panel z boku albo u dołu), na komputerze w ramce – przełącznik **W ramce / Na miejscu** w nagłówku. *(2.0)* Wszystkie opcje kafelków bez YAML, panel ostrzega o brakujących lub nieistniejących encjach. |
| 🗂️ **Szablony i kopie** *(od 1.0.4)* | dowolny kafelek zapiszesz jako **szablon** i wstawisz jednym dotknięciem na każdym dashboardzie; przy każdym zapisie układu powstaje **kopia zapasowa** (10 ostatnich) – przywrócisz ją, wyeksportujesz do pliku albo zaimportujesz w panelu Aurora One. |
| 🪄 **Kreator** | wybierasz motyw i obszary HA – kreator dobiera pokoje, czujniki, światła, urządzenia i moduły i układa gotowy dashboard z widokiem głównym i wygaszaczem. *(2.0)* Albo **Gotowe od razu** – pokoje ze wszystkich obszarów jednym dotknięciem. |
| 👪 **Domownicy** *(od 2.6)* | każde konto Home Assistanta ma własne widoki w menu, dock i stronę startową – każdy ustawia je sam w Ustawienia → Moje; prawo do zmiany układu bez konta administratora; podgląd „Zobacz jako ta osoba” |
| ⚙️ **Ustawienia w integracji** *(2.0)* | ustawienia domu (pokoje, czujniki, moduły) i opcje karty są zapisane w integracji – jedno źródło dla wszystkich urządzeń, zmiana widoczna od razu na każdym ekranie, 20 ostatnich kopii. Edycja bez YAML w **Ustawienia → Ustawienia domu** (zakładka **Widoki** – wybór widoków w menu i docku). Pokoje powiązane z obszarem HA same dobierają nowe czujniki i urządzenia. Przejście z 1.x: [docs/MIGRACJA-2.0.md](docs/MIGRACJA-2.0.md). |
| 🏠 **Pokoje i widoki** | widok pokoju ze wspólnym szablonem (albo własnym układem dla wybranego pokoju) i gotowe widoki: Światła *(wszystkie światła w sekcjach pomieszczeń)*, Pogoda, Szkoła, Kalendarz, Klimat, Powietrze, Multimedia, Energia, Ogrzewanie, Baterie, Serwer, Zasłony i bramy, Zadania, Historia dnia, Odkurzacz, Aurora Guard – każdy da się przebudować z kafelków, a wybrane sekcje wstawić na ekran główny. **Osoby** – mapa, miejsce pobytu i dane urządzeń (np. bateria). **Kamery** – siatka kamer z odświeżanym obrazem i informacją o ruchu, po dotknięciu obraz na żywo. **Sport** – w jednym widoku Formuła 1, piłka nożna (wybrane ligi: europejskie, puchary UEFA, reprezentacje; Ekstraklasa, I liga i Puchar Polski z darmowym kluczem API-Football) i koszykówka NBA – mecze na żywo, terminarz, wyniki i tabele; włączane w Ustawieniach domu. |
| 🧒 **Dashboard dla dziecka** | osobny, prosty ekran tworzony w panelu Aurora One (Nowy dashboard → Dla dziecka): obowiązki z punktami, lekcje, zadania domowe, pogoda i światła w pokoju; trzy motywy. Rodzic dodaje i potwierdza obowiązki w widoku Zadania. Dashboard widzą wybrane konta i administratorzy – to wygodny podział, a nie zabezpieczenie dostępu do Home Assistanta |
| 🌧️ **Wygaszacz** | osobny widok `/wygaszacz` z kafelków i pełnoekranową animacją pogody: deszcz i śnieg w warstwach głębi, chmury, słońce, gwiazdy i księżyc, mgła, wiatr, grad, burza. |
| 🩺 **Zdrowie systemu** | dla administratora: kopie zapasowe (wiek, nieudane próby, „Kopia teraz”), naprawy HA, integracje z błędem, aktualizacje, miejsce na dysku, słabe baterie i urządzenia offline – w jednym widoku z przejściem do właściwej strony HA; sprawy wymagające uwagi trafiają do dzwonka i na ekran główny. |
| 🛠️ **System** (od 2.5) | dla administratora: aktualizacje z opisem zmian i kopią przed instalacją, kopie zapasowe, problemy i dziennik, bezpieczny restart Home Assistanta po sprawdzeniu konfiguracji; może chronić go kod PIN z Aurora Guard |
| 🌍 **Język** | polski i angielski – automatycznie wg profilu użytkownika w HA, z możliwością wyboru w Ustawieniach na danym urządzeniu. |
| ⚡ **Lekkość** | odświeżane są tylko zmienione kafelki, animacje wyłącznie na karcie graficznej (CSS) i wyłączane przy ograniczonym ruchu w systemie, plik karty wysyłany skompresowany. |

---

## 📦 Instalacja

### Marketplace (zalecane)

Marketplace (w polskim interfejsie **Katalog społeczności**) jest wbudowany w Home Assistanta i zastąpił HACS.

1. Kliknij przycisk **Otwórz w Marketplace** powyżej – albo w Marketplace: zakładka **Dodaj z linku**, wpisz `https://github.com/jaque66/aurora-one`, typ **Integracja**, **Dodaj** (dodanie repozytorium wymaga połączenia z GitHubem – Marketplace o nie poprosi).
2. Otwórz **Aurora One** i kliknij **Zainstaluj**.
3. **Zrestartuj Home Assistanta.**
4. **Ustawienia → Urządzenia i usługi → Dodaj integrację → Aurora One** (albo przycisk **Dodaj integrację** powyżej).

### Ręcznie

1. Pobierz najnowsze [wydanie](https://github.com/jaque66/aurora-one/releases) i skopiuj katalog `custom_components/aurora_one` do katalogu konfiguracji HA (`config/custom_components/aurora_one`).
2. Zrestartuj Home Assistanta i dodaj integrację **Aurora One** jak wyżej.

Starsze wersje Home Assistanta bez Marketplace: przez HACS (**⋮ → Niestandardowe repozytoria**, te same dane, potem **Pobierz**).

> Karta ładuje się przez integrację – **nie dodawaj** zasobu Lovelace ręcznie.

---

## 🚀 Pierwsze uruchomienie

1. W pasku bocznym otwórz **Aurora One** (widoczne dla administratorów).
2. Kliknij **Nowy dashboard** i podaj nazwę, adres (np. `aurora-dom`), ikonę oraz to, czy dashboard ma być w pasku bocznym i tylko dla administratorów.
3. Wybierz, jak zacząć:
   - **Kreator** – zaznacz motyw i obszary HA; w kolejnych krokach poprawisz pokoje, dom i moduły, a na końcu kreator zapisze dashboard,
   - **Tryb swobodny** – pusta siatka i od razu edytor,
   - **Kopia** – kopia istniejącego dashboardu Aurora One razem z układem.
4. Gotowe – dashboard otwiera się automatycznie. W panelu Aurora One masz listę dashboardów z przyciskami **Otwórz**, **Edytuj**, **Kopia** i **Usuń**.

<details>
<summary>Karta w zwykłym pulpicie (bez panelu)</summary>

Kartę **Aurora One** możesz też dodać do dowolnego pulpitu, najlepiej w widoku typu **Panel**:

```yaml
views:
  - title: Dom
    path: home
    type: panel
    cards:
      - type: custom:aurora-one-card
```

Karta bez konfiguracji pokaże administratorowi ekran startowy z opcjami **Gotowe od razu**, **Kreator** i **Tryb swobodny**. W oknie dodawania karty zamiast podglądu widać krótką instrukcję – zapisz kartę i wyjdź z edycji.
</details>

---

## ✏️ Edycja

- **Edytuj** w pasku dashboardu (tylko administrator) otwiera edytor: po lewej podgląd wybranego urządzenia (Telefon / Tablet / Komputer), po prawej panel kafelka i katalog.
- Lista u góry przełącza **ekran główny**, **pokoje** (wspólny szablon albo własny układ pokoju), **gotowe widoki**, **własne widoki** i **wygaszacz**.
- Kafelek zaznaczasz dotknięciem; **ponowne dotknięcie albo Esc** odznacza. Przeciągasz go, rozmiar zmieniasz uchwytami albo strzałkami. Edytor pilnuje najmniejszego czytelnego rozmiaru.
- Zmiany zapisuje **Zapisz**; **Odrzuć zmiany** przywraca stan sprzed edycji, **Domyślny** – układ domyślny.
- *(od 1.0.4)* **Zapisz jako szablon** (w panelu kafelka) zapamiętuje kafelek z treścią, stylem, akcjami i rozmiarem; wstawisz go z **Dodaj kafelek → Moje szablony** na każdym dashboardzie.
- *(od 1.0.4)* **Kopie zapasowe** – każdy zapis układu tworzy kopię poprzedniej wersji (10 ostatnich). W panelu **Aurora One → Kopie zapasowe** przywrócisz wybraną wersję, wyeksportujesz układ do pliku albo zaimportujesz go z pliku.
- Na telefonie wolne miejsca domykają się automatycznie, na tablecie i komputerze – przyciskiem **Domknij luki teraz**.

## 🌙 Wygaszacz

Kreator tworzy widok `/wygaszacz` (adres: `/<dashboard>/wygaszacz`). Ustaw go jako wygaszacz w aplikacji kiosku (np. Fully Kiosk Browser) albo przełączaj automatyzacją (np. *browser_mod*). Dotknięcie ekranu wraca do widoku głównego. Układ wygaszacza edytujesz w edytorze (lista widoków → **Wygaszacz ekranu**); tam włączysz też **animację pogody w tle**.

## 🔄 Aktualizacja

Marketplace pokaże nową wersję (także w **Ustawienia → Aktualizacje**) – zainstaluj ją i odśwież stronę dashboardu. Wersja jest widoczna w edytorze i w panelu Aurora One. Lista zmian: [CHANGELOG.md](CHANGELOG.md).

**Czy trzeba zrestartować Home Assistanta?** Marketplace prosi o restart po każdej aktualizacji integracji, także wtedy, gdy zmieniła się tylko karta. Restart jest naprawdę potrzebny tylko wtedy, gdy zmieniła się część działająca w HA: informuje o tym opis wydania, a od wersji 2.2.0 także widok **Zdrowie systemu → Przegląd** (administrator). Gdy widać tam „wystarczy odświeżyć stronę” albo „restart nie jest potrzebny”, komunikat Marketplace można pominąć – zniknie przy następnym restarcie.

**Wersje testowe (beta)** – większe zmiany najpierw trafiają do wydań testowych (np. `1.0.4-beta.1`). Żeby je dostawać: Marketplace → **Aurora One** → **⋮ → Uwzględnij wersje testowe**. Powrót do wersji stabilnej: **⋮ → Pomiń wersje testowe**, a potem **⋮ → Zainstaluj inną wersję** i najnowsza wersja bez „beta” / „rc”.

**Z 1.x na 2.0** – ustawienia same przechodzą do integracji (YAML zostaje jako kopia). Co się zmienia i jak wrócić: [docs/MIGRACJA-2.0.md](docs/MIGRACJA-2.0.md).

## 🛠️ Rozwiązywanie problemów

- **Nie widzę zmian po aktualizacji** – odśwież stronę (w aplikacji Companion: przeciągnij w dół albo *Odśwież* w menu). Wersję sprawdzisz w **Ustawienia → Informacje** na dashboardzie lub w edytorze.
- **Brak panelu Aurora One** – panel widzą tylko administratorzy; sprawdź, czy integracja jest dodana w *Urządzenia i usługi*.
- **Kafelek pokazuje „Wybierz … w edytorze”** – kafelek nie ma jeszcze ustawionej encji; zaznacz go w edytorze i wybierz ją w zakładce *Treść*.

---

## 📏 Kafelki – opis i najmniejszy czytelny rozmiar

<details>
<summary>Tabela kafelków</summary>

Edytor nie pozwala zmniejszyć kafelka poniżej tego rozmiaru, a w zakładce *Treść* pokazuje minimum w kratkach bieżącego urządzenia. Kratki dla typowych ekranów: telefon 390 px (8 kolumn), tablet 1280×800, komputer z treścią na 1280 px (siatka 48×32).

Galeria wszystkich kafelków ze zdjęciami: [docs/kafelki.md](docs/kafelki.md).

| Kafelek | Opis | Najmniej (px) | Telefon | Tablet | Komputer |
|---|---|---|---|---|---|
| Baner | Powitanie z zegarem i datą, pogoda z prognozą i animacją (dowolna encja `weather.*`, opcjonalnie własny czujnik temperatury i wilgotności – od 1.0.4), żywy domek / Puls domu / Wstęga domu, przełącznik jasny / ciemny. | 580×110 px (telefon: cała szerokość) | 8×10 | 24×5 | 24×4 |
| Puls domu | Pierścień zdrowia domu (uwagi, powietrze, światła, komfort) z procentem i listą uwag; dotknięcie otwiera szczegóły. | 170×160 px | 4×7 | 8×8 | 8×6 |
| Wstęga domu | Pierścień splecionych nitek w kolorach stanu domu z procentem zdrowia, co jakiś czas zamienia się w znak statusu; obok opis uwag i ikony kategorii, a na małym kafelku same ikony dookoła wstęgi. | 120×120 px | 3×5 | 6×6 | 6×5 |
| Zegar | Godzina i data, opcjonalnie z bieżącą pogodą. | 140×80 px | 4×4 | 7×4 | 7×3 |
| Zegar i żywy domek | Zegar z powitaniem obok żywego domku (okna = światła, dym = ogrzewanie). | 220×100 px | 5×4 | 10×5 | 10×4 |
| Pogoda | Pogoda z wybranej encji: stan, temperatura, wilgotność, animacja i prognoza godzinowa lub dzienna. | 150×80 px | 4×4 | 7×4 | 7×3 |
| Żywy domek | Animowany domek pokazujący stan domu (światła w oknach, ogrzewanie, alarmy). | 90×80 px | 3×4 | 5×4 | 5×3 |
| Alarmy | Lista aktywnych alarmów i ostrzeżeń domu; gdy nic się nie dzieje – „Brak alarmów i ostrzeżeń”. | 220×56 px | 5×3 | 10×3 | 10×3 |
| Tekst | Dowolny tekst lub szablon Home Assistanta. | 120×50 px | 3×3 | 6×3 | 6×2 |
| Logo | Animowany napis (własny tekst) – kilka animacji do wyboru, także na wygaszacz. | 120×44 px | 3×3 | 6×3 | 6×2 |
| Pokój – kafelkowy | Pokój z temperaturą, wilgotnością, obecnością, światłami, klimatem, mediami i zasłonami (do wyboru); dotknięcie otwiera widok pokoju. | 170×100 px | 4×4 | 8×5 | 8×4 |
| Pokój – klasyczny | Pokój w układzie poziomym: ikona, nazwa z obecnością i światłami, temperatura po prawej. | 190×80 px | 5×3 | 9×4 | 9×4 |
| Pokój – nowoczesny | Pokój w układzie pionowym: ikona i temperatura u góry, nazwa i stan na dole. | 170×120 px | 4×5 | 8×6 | 8×5 |
| Pokój – własny | Tylko nazwa pomieszczenia i wybrane encje (podpowiadane z obszaru HA) – każda w wybranym miejscu: przy nazwie, duża wartość, obok dużej albo rząd na dole; czujnik obecności jako „ktoś jest / pusto”; opcjonalnie swobodne rozmieszczenie – nazwę, ikonę i encje przeciągasz po kafelku i zmieniasz ich rozmiar, osobno na telefonie, tablecie i komputerze (od 1.0.4). | 170×100 px | 4×4 | 8×5 | 8×4 |
| Pokój – stan *(od 1.0.4)* | Mały kafelek ze stanem: nazwa z obecnością i ikona pokoju, 1–2 wybrane wartości z jednostką, ikony monitorowanych urządzeń (kolorowe = aktywne, szare = nie; wybór w edytorze); dotknięcie otwiera okno pokoju ze sterowaniem albo cały widok pokoju. | 140×100 px | 4×4 | 7×5 | 7×4 |
| Pokoje (wszystkie) | Wszystkie pokoje w jednej siatce dopasowanej do szerokości kafelka. | 300×130 px | 7×5 | 13×6 | 13×5 |
| Światła | Lista świateł z przełącznikami i przyciskiem „Zgaś wszystkie”. | 240×170 px | 6×7 | 11×8 | 11×6 |
| Sterowanie światłem | Jedno światło: przeciągnięcie w lewo / prawo zmienia jasność (albo barwę w trybie koloru – ikona na końcu paska), dotknięcie włącza / wyłącza, przytrzymanie otwiera okienko z jasnością, barwą bieli, kolorem i efektami; dla grupy świateł okienko pokazuje też każde światło z grupy osobno (od 1.0.4). | 120×60 px | 3×3 | 6×3 | 6×3 |
| Klimat i klimatyzacja *(od 1.0.4)* | Termostat albo klimatyzator: przeciągnięcie w lewo / prawo zmienia temperaturę zadaną (w trybie auto cały zakres od–do), dotknięcie wyłącza / włącza w ostatnim trybie, przytrzymanie otwiera okienko z −/+, trybami (grzanie, chłodzenie, auto, osuszanie, wentylator), presetami, wentylatorem, nawiewem i wilgotnością. | 140×60 px | 4×3 | 7×3 | 7×3 |
| Sceny i tryby *(od 1.0.4)* | Przyciski scen, skryptów i trybów (np. Wieczór, Film, Wyjście z domu); podświetlona ostatnio uruchomiona scena lub włączony tryb, opcjonalne potwierdzenie drugim dotknięciem. | 140×64 px | 4×3 | 7×4 | 7×3 |
| Pasek pokoi *(od 1.0.4)* | Przewijany pasek przycisków ze wszystkimi pokojami, bieżący pokój podświetlony; dotknięcie przełącza widok pokoju. Do umieszczenia u góry widoku pokoju; wybrane pokoje można ukryć, ikony opcjonalne. | 200×40 px | 5×3 | 9×3 | 9×2 |
| Panel pokoju *(od 1.0.4)* | Sekcje widoku pokoju w jednym stylu: nagłówek z temperaturą, wilgotnością i wykresem z 24 h, oświetlenie (główna lampa z suwakiem, pozostałe światła i sceny), rolety (pozycja, przyciski, 100/80/50%), czujniki i status, termostat, multimedia (okładka, sterowanie, głośność, źródła). Gotowy szablon „Panel” w widoku pokoju. | 280×70 px (termostat) – 300×220 px (nagłówek) | 12×3 – 12×10 | 24×4 – 24×12 | 8×3 – 8×11 |
| Światła – siatka *(od 1.0.4)* | Duże przyciski świateł (ikona, nazwa, jasność) podświetlone kolorem światła; dotknięcie włącza / wyłącza, przytrzymanie otwiera okienko światła. Własne nazwy i kolejność. | 150×110 px | 4×5 | 7×5 | 7×4 |
| Klimat i klimatyzacja – panel *(od 1.0.4)* | Wygląd „Panel”: temperatura w pokoju, duża temperatura zadana z −/+, przycisk zasilania i przyciski trybów bezpośrednio na kafelku. | 260×150 px | 6×6 | 12×7 | 12×5 |
| Zasłony i bramy | Zasłony, rolety i bramy z otwieraniem / zamykaniem. | 200×120 px | 5×5 | 9×6 | 9×5 |
| Termostat | Temperatura zadana i bieżąca z przyciskami +/−. | 170×150 px | 4×6 | 8×7 | 8×5 |
| Odkurzacz | Stan robota sprzątającego, bateria i start / powrót do bazy. | 220×76 px | 5×4 | 10×4 | 10×3 |
| Powietrze | Jakość powietrza (PM2.5) i sterowanie oczyszczaczem. | 200×110 px | 5×5 | 9×5 | 9×4 |
| Energia | Przepływ energii: produkcja PV, zużycie domu, sieć i bateria; bez tych czujników – dzisiejsze zużycie urządzeń z ustawień Energii w Home Assistancie. | 200×120 px | 5×5 | 9×6 | 9×5 |
| Domownicy | Domownicy z obecnością (w domu / poza domem). | 200×110 px | 5×5 | 9×5 | 9×4 |
| Encja | Dowolna encja ze stanem; przełączalne włącza się dotknięciem. | 130×56 px | 4×3 | 6×3 | 6×3 |
| Przycisk | Encja jako przycisk (przełącz, uruchom skrypt lub scenę). | 130×56 px | 4×3 | 6×3 | 6×3 |
| Suwak | Suwak dla światła, rolety, głośności, wentylatora lub liczby. | 160×64 px | 4×3 | 7×4 | 7×3 |
| Alarm | Panel alarmu z uzbrajaniem i rozbrajaniem. | 180×110 px | 5×5 | 8×5 | 8×4 |
| Minutniki | Aktywne minutniki z czasem do końca. | 180×90 px | 5×4 | 8×5 | 8×4 |
| Media | Odtwarzacz z okładką i sterowaniem; w trybie automatycznym pokazuje to, co gra (także telewizory i dekodery z uruchomioną aplikacją). | 220×76 px | 5×4 | 10×4 | 10×3 |
| Kamera | Obraz z kamery co sekundę, ▶ = na żywo w kafelku. | 160×100 px | 4×4 | 7×5 | 7×4 |
| Powiadomienia | Powiadomienia i ostrzeżenia w zakładkach (alarmy, informacje, szkoła, system…); od 1.0.4 przy części wpisów szybka akcja (np. „Wyłącz” TV, „Pauza”, „Do bazy”), a każdy wpis można odłożyć na godzinę. | 240×180 px | 6×7 | 11×8 | 11×6 |
| Kalendarz | Tydzień z wydarzeniami z wybranych kalendarzy (te same kalendarze w widoku Kalendarz). | 250×170 px | 6×7 | 11×8 | 11×6 |
| Lista zadań | Lista zadań z odhaczaniem. | 180×120 px | 5×5 | 8×6 | 8×5 |
| Wskaźnik | Wartość encji jako wskaźnik (gauge). | 130×120 px | 4×5 | 6×6 | 6×5 |
| Wykres | Wykres historii encji. | 180×100 px | 5×4 | 8×5 | 8×4 |
| Szkoła | Plan lekcji, oceny i sprawdziany (eduVULCAN). | 240×150 px | 6×6 | 11×7 | 11×5 |
| Paliwa | Ceny paliw z czujników (dziś i zmiana od wczoraj). | 220×76 px | 5×4 | 10×4 | 10×3 |
| Szukaj *(od 2.3)* | Otwiera wyszukiwarkę urządzeń, pokoi, widoków i scen. W wąskim kafelku sama lupa; opcja: własny napis. | 48×44 px | 2×2 | 3×3 | 3×3 |
| Kod QR | Dowolny tekst jako kod QR (adres strony, Wi-Fi dla gości, numer telefonu) z opcjonalnym podpisem. Kod powstaje na urządzeniu – tekst nie jest nigdzie wysyłany. | 120×120 px | 4×6 | 6×5 | 5×5 |
| Raport tygodnia | Najważniejsze liczby tygodnia ze zmianą względem poprzedniego: średnia temperatura, energia, światła, prania, PM2.5, słabe baterie. Dotknięcie „Więcej” otwiera pełny raport. | 220×240 px | 6×10 | 10×11 | 8×10 |
| Punkty dziecka | Punkty dziecka, liczba obowiązków i najbliższa lekcja; dotknięcie otwiera jego listę w widoku Zadania. Dziecko = lista zadań HA `todo.zadania_<imię>`. | 170×100 px | 4×5 | 8×5 | 6×4 |
| Na teraz | Sam dobiera zawartość: 1–4 kafelki wg pory dnia (poranek, dzień, wieczór, noc), obecności (nikogo w domu) i bieżących spraw (alarm, minutnik, mecz, muzyka, sprzątanie). Zestaw można przypiąć, a automat wyłączyć w kafelku albo na urządzeniu (Ustawienia → Wygląd). Opcje: co może się pojawiać, godziny, liczba kafelków. | 250×190 px | 8×12 | 24×10 | 24×8 |
| Piłka nożna | Mecze na żywo i najbliższe z lig wybranych w widoku Sport (wynik, minuta, herby); „Więcej” otwiera widok. Opcja: liczba meczów. | 240×150 px | 6×7 | 12×8 | 12×6 |
| Koszykówka NBA | Mecze NBA na żywo (kwarta i czas) i najbliższe, z bilansami drużyn; „Więcej” otwiera widok. Opcja: liczba meczów. | 240×150 px | 6×7 | 12×8 | 12×6 |
| Aurora Guard | Telefony dzieci: obecność, bateria i blokada aplikacji. | 220×120 px | 5×5 | 10×6 | 10×5 |

</details>

<details>
<summary>Sekcje widoków i pokoju</summary>

Kafelki sekcji mierzą treść na bieżąco: minimum to najwęższa szerokość bez wychodzenia treści i wysokość treści przy 75% skali (najwyżej 260 px – dłuższe listy przewijają się). Gdy kafelek jest niższy niż treść, treść zmniejsza się do 75%, dalej przewija się. Przykładowe wartości:

| Widok | Sekcja | Min. px | Tablet | Komputer | Telefon |
|---|---|---|---|---|---|
| Pogoda | Pogoda teraz | 220×260 | 10×12 | 10×9 | 5×10 |
| Pogoda | Najbliższe godziny | 220×110 | 10×5 | 10×4 | 5×5 |
| Pogoda | Prognoza dzienna | 220×139 | 10×7 | 10×5 | 5×6 |
| Pogoda | Słońce | 220×100 | 10×5 | 10×4 | 5×4 |
| Szkoła | Uczeń i zakładki | 760×116 | 32×6 | 32×4 | 8×5 |
| Szkoła | Średnia i oceny | 220×260 | 10×12 | 10×9 | 5×10 |
| Szkoła | Najbliższe lekcje | 220×120 | 10×6 | 10×5 | 5×5 |
| Szkoła | Najbliższy sprawdzian | 220×66 | 10×4 | 10×3 | 5×3 |
| Kalendarz | Lista / miesiąc | 220×138 | 10×7 | 10×5 | 5×6 |
| Kalendarz | Najbliższe wydarzenie | 220×89 | 10×5 | 10×4 | 5×4 |
| Kalendarz | Wydarzenia | 220×146 | 10×7 | 10×5 | 5×6 |
| Klimat | Pokój (każdy pokój osobno) | 220×106 | 10×5 | 10×4 | 5×5 |
| Powietrze | Jakość powietrza | 220×216 | 10×10 | 10×7 | 5×9 |
| Powietrze | Oczyszczacz | 220×134 | 10×6 | 10×5 | 5×6 |
| Powietrze | PM2.5 · 24 h | 220×90 | 10×5 | 10×4 | 5×4 |
| Powietrze | Filtr | 220×71 | 10×4 | 10×3 | 5×3 |
| Multimedia | Blokada urządzeń | 220×192 | 10×9 | 10×7 | 5×8 |
| Multimedia | Włączone | 220×69 | 10×4 | 10×3 | 5×3 |
| Multimedia | Pozostałe | 220×260 | 10×12 | 10×9 | 5×10 |
| Multimedia | Dom na TV | 220×260 | 10×12 | 10×9 | 5×10 |
| Multimedia | Radio | 220×56 | 10×3 | 10×3 | 5×3 |
| Energia | Animowany przepływ energii, zużycie i koszt urządzeń | 220×177 | 10×8 | 10×6 | 5×7 |
| Ogrzewanie | Termostaty | 220×84 | 10×4 | 10×3 | 5×4 |
| Baterie | Podsumowanie baterii | 220×77 | 10×4 | 10×3 | 5×4 |
| Baterie | Lista baterii | 220×260 | 10×12 | 10×9 | 5×10 |
| Serwer | Stan serwera (każdy osobno) | 220×86 | 10×5 | 10×3 | 5×4 |
| Serwer | Maszyny i kontenery | 220×260 | 10×12 | 10×9 | 5×10 |
| Serwer | Dyski | 220×260 | 10×12 | 10×9 | 5×10 |
| Zasłony i bramy | Zasłony i bramy | 220×84 | 10×4 | 10×3 | 5×4 |
| Zadania | Listy (zakładki) | 760×40 | 32×3 | 32×2 | 8×2 |
| Zadania | Postęp | 220×83 | 10×4 | 10×3 | 5×4 |
| Zadania | Zadania | 220×69 | 10×4 | 10×3 | 5×3 |
| Historia dnia | Historia dnia | 220×260 | 10×12 | 10×9 | 5×10 |
| Formuła 1 | Zakładki | 220×77 | 10×4 | 10×3 | 5×4 |
| Formuła 1 | Najbliższy wyścig | 220×161 | 10×8 | 10×6 | 5×7 |
| Formuła 1 | Klasyfikacja kierowców | 220×195 | 10×9 | 10×7 | 5×8 |
| Formuła 1 | Klasyfikacja zespołów | 220×253 | 10×11 | 10×9 | 5×10 |
| Formuła 1 | Ostatni wyścig | 220×260 | 10×12 | 10×9 | 5×10 |
| Odkurzacz | Sterowanie | 220×111 | 10×6 | 10×4 | 5×5 |
| Odkurzacz | Kamera | 220×103 | 10×5 | 10×4 | 5×5 |
| Odkurzacz | Tryb sprzątania | 220×178 | 10×8 | 10×6 | 5×7 |
| Odkurzacz | Moc ssania | 220×148 | 10×7 | 10×5 | 5×6 |
| Odkurzacz | Ilość wody | 220×148 | 10×7 | 10×5 | 5×6 |
| Odkurzacz | Liczba przejść | 220×148 | 10×7 | 10×5 | 5×6 |
| Odkurzacz | Sprzątanie pokoi | 220×260 | 10×12 | 10×9 | 5×10 |
| Odkurzacz | Części eksploatacyjne | 220×209 | 10×10 | 10×7 | 5×8 |
| Aurora Guard | Telefony dzieci | 220×142 | 10×7 | 10×5 | 5×6 |
| Pokój (kafelki pokoju) | Stan pokoju | 220×101 | 10×5 | 10×4 | 5×5 |
| Pokój (kafelki pokoju) | Termostat | (brak danych w teście) | – | – | – |
| Pokój (kafelki pokoju) | Automatyka | 220×117 | 10×6 | 10×4 | 5×5 |
| Pokój (kafelki pokoju) | Panel w pokoju | 220×103 | 10×5 | 10×4 | 5×5 |
| Pokój (kafelki pokoju) | Urządzenia | 220×215 | 10×10 | 10×7 | 5×9 |
| Pokój (kafelki pokoju) | Zasłony i bramy | (brak danych w teście) | – | – | – |
| Pokój (kafelki pokoju) | Pralka | (brak danych w teście) | – | – | – |
| Pokój (kafelki pokoju) | Multimedia | 220×105 | 10×5 | 10×4 | 5×5 |
| Pokój (kafelki pokoju) | Energia | (brak danych w teście) | – | – | – |
| Pokój (kafelki pokoju) | Temperatura · 24 h | 220×90 | 10×5 | 10×4 | 5×4 |
| Pokój (kafelki pokoju) | Wilgotność · 24 h | 220×90 | 10×5 | 10×4 | 5×4 |

</details>

---

<p align="center"><sub>Aurora One · licencja <a href="LICENSE">MIT</a> · interfejs po polsku i angielsku · zgłoszenia i pomysły: <a href="https://github.com/jaque66/aurora-one/issues">Issues</a></sub></p>

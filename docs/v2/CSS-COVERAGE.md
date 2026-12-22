# Pokrycie CSS karty

Wygenerowane przez `tools/csscov.py` (tablet testowy, tylko odczyt).

Reguł z selektorem: 3171, użytych choć raz: 1126 (36%).

## Przebiegi

- tablet ciemny studio: 963 pasujących (nowych 963)
- tablet ciemny pulse: 981 pasujących (nowych 18)
- tablet ciemny winter: brak wyniku
- tablet jasny studio: 1019 pasujących (nowych 58)
- tablet jasny material: 1040 pasujących (nowych 23)
- phone ciemny studio: 854 pasujących (nowych 64)
- phone ciemny pulse: 872 pasujących (nowych 0)
- phone ciemny winter: brak wyniku
- phone jasny studio: 907 pasujących (nowych 0)
- phone jasny material: 927 pasujących (nowych 0)

## Co nie zostało użyte (2045 reguł, 237 KB)

- **Martwe w Aurora One** (do usunięcia): dawny ekran Pulse – `#pulse`, `#hero`, `#wxt`, `.rm`, `.lp` / `.lts`, `.chip`, `.wxo`, `#scroll` w układzie siatki, `#orb`; stare motywy Pulse `#root.th-*`; stary edytor Pulse `#edbar`, `#edph`, `.edf`, `.ef`; `#s3d`. Razem ok. 50 KB / ~400 reguł.
- **Potrzebne innym dashboardom** (zostają, ale do doczytywania na żądanie): style kafelków i wyglądów, których ten dashboard nie używa (`#root.sto …`, 769 reguł, 84 KB), widoki i okna w rzadkich stanach.

Wniosek dla etapu 1: zamiast jednego arkusza – style rdzenia + style typów kafelków i widoków dokładane, gdy dany kafelek / widok pojawi się na ekranie.

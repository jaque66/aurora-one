# Mapa kodu karty (etap 0 planu 2.0)

Wygenerowane przez `tools/codemap.py` – nie edytować ręcznie.

## Pliki

| Plik | Rozmiar | Wierszy |
|---|---:|---:|
| `src/aurora-one.js` | 1270 KB | 6166 |
| `src/editor.js` | 117 KB | 376 |
| `src/i18n-en-1.js` | 20 KB | 58 |
| `src/i18n-en-2.js` | 56 KB | 100 |
| `src/i18n.js` | 7 KB | 60 |
| `src/panel.js` | 18 KB | 110 |
| `src/wizard.js` | 30 KB | 148 |

## Klasy w `aurora-one.js`

| Klasa | Od wiersza |
|---|---:|
| `AuroraBase` | 560 |
| `AuroraSaverBase` | 1442 |
| `AuroraPulseCard` | 3258 |
| `AuroraOneCard` | 5936 |
| `AuroraPulseSaver` | 6030 |
| `AuroraOneSaver` | 6161 |

## Największe stałe (style, słowniki)

| Stała | Wiersz | Rozmiar |
|---|---:|---:|
| `PULSE_CSS` | 1545 | 360 KB |
| `CSS` | 70 | 87 KB |
| `STO_ND` | 3215 | 16 KB |
| `SAVER_CSS` | 5938 | 11 KB |
| `SV_CSS` | 1393 | 6 KB |
| `SV_ED_CSS` | 6011 | 3 KB |
| `hudSvCss` | 13 | 3 KB |
| `MD_V` | 1488 | 2 KB |
| `HUD_SCH` | 47 | 2 KB |
| `AO_ALM_CSS` | 548 | 1 KB |
| `ROOM_LINE` | 3225 | 1 KB |
| `PULSE_VIEWS` | 3217 | 1 KB |
| `AO_MIN` | 3254 | 1 KB |
| `PTHEMES` | 3200 | 1 KB |
| `AO_VKEY` | 3250 | 0 KB |
| `hudPal` | 65 | 0 KB |
| `roomKind` | 3236 | 0 KB |
| `HUD_SKY` | 67 | 0 KB |
| `WX` | 28 | 0 KB |
| `PC` | 4 | 0 KB |

## Metody wg obszaru

| Obszar | Metod | Rozmiar |
|---|---:|---:|
| rdzeń Pulse / wspólne | 178 | 269 KB |
| Aurora One – dodatki | 120 | 110 KB |
| Studio – ekran z kafelków | 37 | 97 KB |
| widoki | 19 | 80 KB |
| inne | 58 | 53 KB |
| Panel pokoju | 10 | 25 KB |
| edytor – tryb edycji układu | 23 | 24 KB |
| wygaszacz | 16 | 16 KB |
| pokój – Stan / okno pokoju | 6 | 13 KB |
| Porządki w encjach | 5 | 9 KB |
| okno opcji urządzenia | 5 | 9 KB |
| szkoła | 14 | 7 KB |
| okno światła | 3 | 7 KB |
| okno klimatu | 3 | 7 KB |
| pełnoekranowy alarm | 6 | 4 KB |
| harmonogram blokad | 3 | 4 KB |

## Największe metody

| Metoda | Klasa | Wiersz | Rozmiar | Odwołań |
|---|---|---:|---:|---:|
| `_pclick` | AuroraPulseCard | 5732 | 42 KB | 1 |
| `_pStoT` | AuroraPulseCard | 4036 | 39 KB | 3 |
| `_pSheet` | AuroraPulseCard | 4649 | 32 KB | 21 |
| `_pStoHtml` | AuroraPulseCard | 4399 | 23 KB | 1 |
| `_vw_szkola` | AuroraPulseCard | 5014 | 17 KB | 0 |
| `_aRp` | AuroraBase | 983 | 15 KB | 1 |
| `_pRender` | AuroraPulseCard | 3765 | 15 KB | 54 |
| `_pGdTime` | AuroraPulseCard | 5177 | 11 KB | 1 |
| `setConfig` | AuroraPulseCard | 3262 | 10 KB | 8 |
| `_stEdDown` | AuroraPulseCard | 4283 | 8 KB | 2 |
| `_pF1Live` | AuroraPulseCard | 5663 | 7 KB | 1 |
| `_vw_odkurzacz` | AuroraPulseCard | 5568 | 7 KB | 0 |
| `hass` | AuroraPulseSaver | 6108 | 7 KB | 39 |
| `_vw_guard` | AuroraPulseCard | 5468 | 7 KB | 0 |
| `_vw_ustawienia` | AuroraPulseCard | 5704 | 6 KB | 0 |
| `_aRibLoop` | AuroraPulseCard | 5317 | 6 KB | 1 |
| `_aRsDraw` | AuroraBase | 1037 | 6 KB | 2 |
| `_issues0` | AuroraBase | 736 | 6 KB | 1 |
| `_aRoomW` | AuroraPulseCard | 5270 | 6 KB | 1 |
| `_pVRender` | AuroraPulseCard | 4805 | 5 KB | 69 |
| `_pStoSettings` | AuroraPulseCard | 4377 | 5 KB | 1 |
| `_aOpDraw` | AuroraBase | 1174 | 5 KB | 2 |
| `_pSkFR` | AuroraPulseCard | 4967 | 5 KB | 14 |
| `_pBento` | AuroraPulseCard | 4472 | 5 KB | 1 |
| `_vw_pogoda` | AuroraPulseCard | 4872 | 5 KB | 0 |
| `_pApplyLayout` | AuroraPulseCard | 3336 | 5 KB | 8 |
| `_aClnDraw` | AuroraBase | 1138 | 5 KB | 12 |
| `_aRwDrag` | AuroraBase | 842 | 4 KB | 1 |
| `_vw_f1` | AuroraPulseCard | 5688 | 4 KB | 0 |
| `_aLpDraw` | AuroraBase | 818 | 4 KB | 2 |
| `_vw_kalendarz` | AuroraPulseCard | 4948 | 4 KB | 0 |
| `_pMenu` | AuroraPulseCard | 4613 | 4 KB | 1 |
| `_vw_pokoj` | AuroraPulseCard | 5142 | 4 KB | 1 |
| `_aViewSecs` | AuroraPulseCard | 5121 | 4 KB | 7 |
| `_vw_zadania` | AuroraPulseCard | 4909 | 3 KB | 0 |
| `_aCpDraw` | AuroraBase | 1191 | 3 KB | 3 |
| `_aSvFxHtml` | AuroraPulseCard | 4526 | 3 KB | 1 |
| `_pEdDraw` | AuroraPulseCard | 3463 | 3 KB | 10 |
| `_pEvRefresh` | AuroraPulseCard | 5504 | 3 KB | 2 |
| `_vw_energia` | AuroraPulseCard | 5630 | 3 KB | 1 |

## Kandydaci do usunięcia (metody bez odwołań)

Nazwa występuje w kodzie tylko w definicji. Przed usunięciem sprawdzić wywołania dynamiczne (`this['_vw_' + k]`, `data-a`).

| Metoda | Klasa | Wiersz | Rozmiar |
|---|---|---:|---:|
| `_svEdOpen` | AuroraPulseSaver | 6049 | 3.4 KB |
| `_pVEdOpen` | AuroraPulseCard | 3599 | 2.6 KB |
| `_pEdOpen` | AuroraPulseCard | 3406 | 2.6 KB |
| `_pStoRoomView` | AuroraPulseCard | 3997 | 1.8 KB |
| `_aRoomEx` | AuroraPulseCard | 5260 | 1.6 KB |
| `_pMxRain` | AuroraPulseCard | 3747 | 1.5 KB |
| `_pStoBday` | AuroraPulseCard | 4392 | 1.3 KB |
| `_pRoomsAuto` | AuroraPulseCard | 3327 | 1.2 KB |
| `_pLtTiles` | AuroraPulseCard | 3537 | 1.1 KB |
| `_pCount` | AuroraPulseCard | 3726 | 0.7 KB |
| `_pRibPal` | AuroraPulseCard | 3739 | 0.5 KB |
| `_pEdAddLight` | AuroraPulseCard | 3450 | 0.4 KB |
| `_pEdOptSet` | AuroraPulseCard | 3448 | 0.4 KB |
| `_pEdLimSet` | AuroraPulseCard | 3449 | 0.3 KB |
| `_aClnOpen` | AuroraBase | 1112 | 0.2 KB |
| `_pEdShow` | AuroraPulseCard | 3452 | 0.1 KB |
| `_pBnCp` | AuroraPulseCard | 5395 | 0.1 KB |

## Metody zdefiniowane wielokrotnie (nadpisywane w klasach pochodnych)

- `constructor` ×2
- `disconnectedCallback` ×2
- `connectedCallback` ×2
- `getCardSize` ×2
- `setConfig` ×2
- `hass` ×2
- `_pHs` ×2

## Ślady starego ekranu Pulse i dawnych wyglądów

| Wzorzec | Wystąpień |
|---|---:|
| `AO_LEG` | 2 |
| `\bPulse\b` | 29 |
| `'kafelki'|Kafelki` | 18 |
| `\bbento\b` | 89 |
| `_pStyle\(\)` | 7 |
| `mo-pl` | 173 |
| `hudOn|hudFix|HUD_` | 10 |
| `jarvis` | 22 |

Razem metod: 506, w tym bez odwołań: 17 (20 KB).

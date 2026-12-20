# Pomiary wydajności (etap 0 planu 2.0)

Tablet testowy (słabszy), przeglądarka kiosku. Mediana z kilku przebiegów; `tools/perf.py`.

| Data | Wersja | Urządzenie | Etykieta | Karta (pobranie / rozmiar / po rozpakowaniu) | LCP | Ekran główny – narysowanie | Aktualizacja stanów | Widoki: pogoda, multimedia, klimat, ustawienia, radio, pokój | Pamięć JS | Elementów DOM |
|---|---|---|---|---|---:|---:|---:|---|---:|---:|
| 2026-12-20 | 1.0.4-18e0cdfc | tablet | 1.0.4 – punkt wyjścia | 122 ms / 1520 KB / 1520 KB | 552 ms | 869 ms | 2.1 ms | 454 ms / 310 ms / 226 ms / 261 ms / 292 ms / 688 ms | 133 MB | 726 |
| 2026-12-20 | 1.0.4-18e0cdfc | phone | 1.0.4 – punkt wyjścia | 289 ms / 1520 KB / 1520 KB | 472 ms | 619 ms | 2 ms | 372 ms / 342 ms / 320 ms / 274 ms / 204 ms / 470 ms | 133 MB | 544 |

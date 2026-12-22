#!/usr/bin/env python3
"""Mapa kodu karty Aurora One (etap 0 planu 2.0).
Uzycie: python3 tools/codemap.py  -> docs/v2/CODEMAP.md
Wypisuje: klasy, metody (rozmiar, liczba odwolan w calym src/), stale (style, slowniki),
kandydatow do usuniecia (metody bez odwolan) i slady starego ekranu Pulse."""
import collections
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
OUT = os.path.join(ROOT, 'docs', 'v2', 'CODEMAP.md')
LIFE = {'constructor', 'connectedCallback', 'disconnectedCallback', 'setConfig', 'getCardSize', 'getGridOptions', 'getConfigElement', 'getStubConfig', 'getLayoutOptions'}
GROUPS = [('_aoe', 'edytor (editor.js)'), ('_stEd', 'edytor – tryb edycji układu'), ('_pSto', 'Studio – ekran z kafelków'), ('_aRp', 'Panel pokoju'), ('_aCln', 'Porządki w encjach'), ('_aAlm', 'pełnoekranowy alarm'),
          ('_aLs', 'harmonogram blokad'), ('_aRs', 'pokój – Stan / okno pokoju'), ('_aLp', 'okno światła'), ('_aCp', 'okno klimatu'), ('_aOp', 'okno opcji urządzenia'), ('_vw_', 'widoki'), ('_sk', 'szkoła'), ('_gd', 'Aurora Guard'),
          ('_sv', 'wygaszacz'), ('_p', 'rdzeń Pulse / wspólne'), ('_a', 'Aurora One – dodatki'), ('_', 'inne')]


def grp(n):
    for pre, g in GROUPS:
        if n.startswith(pre):
            return g
    return 'inne'


def main():
    files = sorted(f for f in os.listdir(SRC) if f.endswith('.js'))
    texts = {f: open(os.path.join(SRC, f), encoding='utf-8').read() for f in files}
    alltxt = '\n'.join(texts.values())
    main_t = texts['aurora-one.js']
    lines = main_t.split('\n')
    # klasy
    classes = [(m.group(1), main_t[:m.start()].count('\n') + 1) for m in re.finditer(r'^class (\w+)', main_t, re.M)]
    # metody: wiersz zaczynajacy sie od dwoch spacji i nazwy z nawiasem
    meths = []
    mre = re.compile(r'^  (?:async )?(?:get |set )?([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*\{', re.M)
    starts = [(m.group(1), m.start(), main_t[:m.start()].count('\n') + 1) for m in mre.finditer(main_t)]
    tops = [m.start() for m in re.finditer(r'^[^\s/*}]', main_t, re.M)]  # granice: wiersze najwyzszego poziomu
    for i, (n, st, ln) in enumerate(starts):
        en = starts[i + 1][1] if i + 1 < len(starts) else len(main_t)
        nt = next((t for t in tops if t > st), len(main_t)); en = min(en, nt)
        meths.append((n, ln, en - st))
    cls_at = lambda ln: max([c for c in classes if c[1] <= ln], key=lambda c: c[1], default=('(moduł)', 0))[0]
    refc = collections.Counter()
    for m in re.finditer(r'(?:\.|\b)([_A-Za-z$][\w$]*)\b', alltxt):
        refc[m.group(1)] += 1
    # stale (duze literaly)
    consts = []
    for m in re.finditer(r'^(?:const|let) (\w+)\s*=\s*', main_t, re.M):
        nxt = re.search(r'^(?:const|let|class|function) \w+', main_t[m.end():], re.M)
        size = (nxt.start() if nxt else len(main_t) - m.end())
        consts.append((m.group(1), main_t[:m.start()].count('\n') + 1, size))
    consts.sort(key=lambda x: -x[2])
    # grupy
    G = collections.OrderedDict()
    for n, ln, sz in meths:
        g = grp(n)
        G.setdefault(g, [0, 0])
        G[g][0] += 1
        G[g][1] += sz
    unused = [(n, ln, sz, cls_at(ln)) for n, ln, sz in meths if n not in LIFE and refc[n] <= 1 and not n.startswith('_vw_')]
    dup = collections.Counter(n for n, _, _ in meths)
    leg = {k: len(re.findall(k, main_t)) for k in [r'AO_LEG', r'\bPulse\b', r"'kafelki'|Kafelki", r'\bbento\b', r'_pStyle\(\)', r'mo-pl', r'hudOn|hudFix|HUD_', r'jarvis']}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    o = ['# Mapa kodu karty (etap 0 planu 2.0)', '', 'Wygenerowane przez `tools/codemap.py` – nie edytować ręcznie.', '', '## Pliki', '', '| Plik | Rozmiar | Wierszy |', '|---|---:|---:|']
    for f in files:
        o.append('| `src/%s` | %d KB | %d |' % (f, len(texts[f].encode()) // 1024, texts[f].count('\n') + 1))
    o += ['', '## Klasy w `aurora-one.js`', '', '| Klasa | Od wiersza |', '|---|---:|'] + ['| `%s` | %d |' % c for c in classes]
    o += ['', '## Największe stałe (style, słowniki)', '', '| Stała | Wiersz | Rozmiar |', '|---|---:|---:|'] + ['| `%s` | %d | %d KB |' % (n, ln, sz // 1024) for n, ln, sz in consts[:20]]
    o += ['', '## Metody wg obszaru', '', '| Obszar | Metod | Rozmiar |', '|---|---:|---:|'] + ['| %s | %d | %d KB |' % (g, v[0], v[1] // 1024) for g, v in sorted(G.items(), key=lambda x: -x[1][1])]
    o += ['', '## Największe metody', '', '| Metoda | Klasa | Wiersz | Rozmiar | Odwołań |', '|---|---|---:|---:|---:|'] + ['| `%s` | %s | %d | %d KB | %d |' % (n, cls_at(ln), ln, sz // 1024, refc[n] - 1) for n, ln, sz in sorted(meths, key=lambda x: -x[2])[:40]]
    o += ['', '## Kandydaci do usunięcia (metody bez odwołań)', '', 'Nazwa występuje w kodzie tylko w definicji. Przed usunięciem sprawdzić wywołania dynamiczne (`this[\'_vw_\' + k]`, `data-a`).', '', '| Metoda | Klasa | Wiersz | Rozmiar |', '|---|---|---:|---:|'] + ['| `%s` | %s | %d | %.1f KB |' % (n, c, ln, sz / 1024) for n, ln, sz, c in sorted(unused, key=lambda x: -x[2])]
    o += ['', '## Metody zdefiniowane wielokrotnie (nadpisywane w klasach pochodnych)', ''] + ['- `%s` ×%d' % (n, k) for n, k in dup.most_common() if k > 1][:40]
    o += ['', '## Ślady starego ekranu Pulse i dawnych wyglądów', '', '| Wzorzec | Wystąpień |', '|---|---:|'] + ['| `%s` | %d |' % (k, v) for k, v in leg.items()]
    o += ['', 'Razem metod: %d, w tym bez odwołań: %d (%.0f KB).' % (len(meths), len(unused), sum(x[2] for x in unused) / 1024), '']
    open(OUT, 'w', encoding='utf-8').write('\n'.join(o))
    print('zapisano', OUT, '– metod:', len(meths), 'bez odwołań:', len(unused))


if __name__ == '__main__':
    main()

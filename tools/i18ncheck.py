#!/usr/bin/env python3
"""Statyczne sprawdzenie tlumaczenia: napisy interfejsu w szablonach src/*.js (tekst miedzy znacznikami, placeholder/title/aria-label),
ktorych nie ma w slowniku AO_EN (ani jako napis, ani jako wzorzec z '#'). Uzupelnia test w happy-dom (tools/smoke: AO_LANG=en node smoke.mjs),
ktory widzi tylko to, co zostalo narysowane.
Uzycie: python3 tools/i18ncheck.py [plik.js ...]"""
import json
import os
import re
import subprocess
import sys

R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src')
SKIP = {'i18n.js', 'i18n-en-1.js', 'i18n-en-2.js'}
FILES = sys.argv[1:] or sorted(f for f in os.listdir(R) if f.endswith('.js') and f not in SKIP)
js = "const fs=require('fs');const AO_EN={};for(const f of ['i18n-en-1.js','i18n-en-2.js'])new Function('AO_EN',fs.readFileSync(process.argv[1]+'/'+f,'utf8'))(AO_EN);console.log(JSON.stringify(AO_EN))"
EN = json.loads(subprocess.run(['node', '-e', js, R], capture_output=True, text=True).stdout)
PAT = [re.compile('^' + re.escape(k).replace('\\#', '#').replace('#', '(.+?)') + '$', re.S) for k in EN if '#' in k]
PL = re.compile(r'[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]|\b(i|w|z|na|do|nie|jest|brak|Brak|się|oraz|lub|dla|przez|pokój|pokoi|teraz|dziś|jutro|kafelek|kafelka|ustawienia|Ustawienia)\b')


def known(t):
    if t in EN:
        return True
    if any(p.match(t) for p in PAT):
        return True
    parts = re.split(r'\s[·•|–]\s', t)   # napisy skladane "a · b"
    return len(parts) > 1 and all(known(x.strip()) or not PL.search(x) for x in parts)


tot = 0
for f in FILES:
    s = open(os.path.join(R, f), encoding='utf-8').read()
    s = re.sub(r'/\*.*?\*/', ' ', s, flags=re.S)
    s = re.sub(r'<style[^>]*>.*?</style>', ' ', s, flags=re.S)
    c = set()
    for m in re.finditer(r'(?:>|\})([^<>{}`]+?)(?=<|\$\{|`)', s):   # tekst w szablonach
        c.add(m.group(1))
    for m in re.finditer(r'(?:placeholder|title|aria-label)="([^"$]+)"', s):
        c.add(m.group(1))
    miss = []
    for t in c:
        t = t.strip().strip(':').strip()
        if len(t) < 3 or not PL.search(t) or re.search(r'[;=]\s|=>|\(\)|\bconst\b|\breturn\b|\|\||&&|\.\w+\(', t):
            continue
        if not known(t):
            miss.append(t)
    if miss:
        print(f'== {f}: {len(miss)}')
        for t in sorted(set(miss)):
            print('  ' + json.dumps(t, ensure_ascii=False))
    tot += len(miss)
print('razem:', tot)

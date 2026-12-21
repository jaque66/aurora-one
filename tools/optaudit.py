#!/usr/bin/env python3
"""Audyt opcji kafelkow: klucze p.* czytane przy rysowaniu kafelka (_pStoT) a klucze ustawiane w panelu edytora (editor.js).
Wypisuje opcje dostepne tylko w YAML (do sprawdzenia recznie: czesc kluczy ustawia kod, nie uzytkownik)."""
import re, os, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
S = open(os.path.join(R, 'aurora-one.js'), encoding='utf-8').read(); E = open(os.path.join(R, 'editor.js'), encoding='utf-8').read()
i = S.index('  _pStoT(id, t, p, P, X, o) {'); j = S.index('\n  _', i + 10); body = S[i:j]
def split(txt, pat):
    out = {}; ms = list(re.finditer(pat, txt))
    for a, m in enumerate(ms):
        end = ms[a + 1].start() if a + 1 < len(ms) else len(txt); seg = txt[m.start():end]
        for t in re.findall(r"'([a-z0-9]+)'", m.group(0)): out.setdefault(t, []).append(seg)
    return out
rd = split(body, r"if \((?:t === '[a-z0-9]+'(?: \|\| )?)+")
ed = split(E, r"else if \((?:T\.t === '[a-z0-9]+'(?: \|\| )?)+\)")
GEN = {'n', 'nm', 'ord', 'es', 'ic', 'r'}   # wspolne: nazwa, nazwy / ikony encji (blok nazw, Styl -> Ikony), kolejnosc; r = pokoj z kontekstu widoku pokoju
KEY = r"data-s[a-z]*=\"([a-zA-Z0-9_]+)\"|(?:cb|sel|txt|num|ent|ents|col)\('([a-zA-Z0-9_]+)'|p\.([a-zA-Z0-9_]+)\s*=|\[['\"]([a-zA-Z0-9_]+)['\"],\s*'"
import json, subprocess
TS = json.loads(subprocess.run(['node', '-e', "const fs=require('fs');const T=new Function(fs.readFileSync(process.argv[1],'utf8')+';return {AO_TS,aoTsFields};')();const o={};for(const t of Object.keys(T.AO_TS))o[t]=[].concat(...T.aoTsFields(t).map(f=>[].concat(f.k||[],f.ks||[])));console.log(JSON.stringify(o))", os.path.join(R, 'tiles.js')], capture_output=True, text=True).stdout or '{}')   # kafelki opisane schematem
tot = 0
for t in sorted(rd):
    used = set(re.findall(r"\bp\.([a-zA-Z_][a-zA-Z0-9_]*)", ''.join(rd[t]))) - GEN
    seg = ''.join(ed.get(t, [])); edk = set(x for g in re.findall(KEY, seg) for x in g if x) | set(re.findall(r"\bp\.([a-zA-Z_][a-zA-Z0-9_]*)", seg))
    edk |= set(TS.get(t, []))
    miss = sorted(used - edk)
    if miss or (t not in ed and t not in TS): tot += len(miss); print(f"{t:12s} {'(brak panelu) ' if t not in ed and t not in TS else ''}tylko YAML?: {', '.join(miss)}")
print('razem kluczy do sprawdzenia:', tot)

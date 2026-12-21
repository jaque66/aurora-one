#!/usr/bin/env python3
"""Wersja testowa karty do pomiarow na zywo bez wgrywania do HA (lokalne narzedzie, plan 2.0).

Buduje dist/ (bez instalacji), zmienia nazwy elementow na *-dev i kladzie plik w /homeassistant/www/ao-dev/.
Strona testowa wczytuje go importem i podmienia karte tylko u siebie (tools/devswap.js) - inne urzadzenia dalej maja wersje z integracji.
Uzycie: python3 tools/devbuild.py"""
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/homeassistant/www/ao-dev/aurora-one-card.js'


def main():
    subprocess.run(['python3', os.path.join(ROOT, 'tools', 'build.py'), '2.0.0-dev', '--no-ha'], check=True, capture_output=True)
    s = open(os.path.join(ROOT, 'dist', 'aurora-one-card.js'), encoding='utf-8').read()
    for n in ('aurora-one-card', 'aurora-one-saver-card', 'aurora-one-panel'):
        s = re.sub(r"(['\"])%s\1" % re.escape(n), r'\1%s-dev\1' % n, s)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, 'w', encoding='utf-8').write(s)
    print('wersja testowa:', OUT, len(s) // 1024, 'KB')


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Galeria kafelkow do dokumentacji (lokalne narzedzie): zrzut kazdego typu kafelka z dema na ZMYSLONYCH danych
(/local/ao-demo/one.html?lay=gal) na Tab10, wyciecie i zapis do docs/tiles/<klucz>.png, potem docs/kafelki.md.

Uzycie: python3 tools/gallery.py            (wszystkie kafelki)
        python3 tools/gallery.py --en       (wersja angielska: docs/tiles-en/*.png i docs/tiles.md)
        python3 tools/gallery.py room:s,media (tylko wybrane)
Wymaga: demo w /homeassistant/www/ao-demo (aktualna karta skopiowana do ao-demo/aurora-one-card.js), Tab10 z browser_mod.
"""
import base64
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.parse
import urllib.request

sys.path.insert(0, '/homeassistant/jarvis_generator/tools/tab10')
import ha  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'tiles')
BROWSER = 'browser_mod_ded3dd28_3299bf48'
W = 'weather.demo_pogoda'
# klucz, typ, ustawienia, szerokosc i wysokosc w kratkach tabletu (48 x 32), nazwa w galerii
TILES = [
    ('banner', 'banner', {'hk': 'ribbon', 'we': W}, 40, 6, 'Baner'), ('pulse', 'pulse', {}, 10, 9, 'Puls domu'), ('ribbon', 'ribbon', {}, 14, 9, 'Wstęga domu'),
    ('clock', 'clock', {'wx': True}, 14, 5, 'Zegar'), ('clockhouse', 'clockhouse', {}, 16, 6, 'Zegar i żywy domek'), ('weather', 'weather', {'we': W, 'fc': 'h', 'n': 4}, 16, 6, 'Pogoda'),
    ('house', 'house', {}, 8, 6, 'Żywy domek'), ('alerts', 'alerts', {}, 16, 4, 'Alarmy'), ('text', 'text', {'txt': 'Miłego dnia! W salonie [[sensor.bh_salon_t]]'}, 14, 3, 'Tekst'), ('logo', 'logo', {'n': 'Aurora'}, 12, 4, 'Logo'),
    ('room', 'room', {'r': 'salon', 'show': ['t', 'h', 'occ', 'light', 'clim', 'media', 'art']}, 15, 8, 'Pokój – kafelkowy'), ('room-c', 'room', {'r': 'kuchnia', 'sty': 'c'}, 12, 4, 'Pokój – klasyczny'),
    ('room-m', 'room', {'r': 'ola', 'sty': 'm'}, 9, 7, 'Pokój – nowoczesny'), ('room-s', 'room', {'r': 'salon', 'sty': 's'}, 9, 5, 'Pokój – stan'),
    ('room-w', 'room', {'r': 'kuchnia', 'sty': 'w', 'wic': True, 'ex': ['binary_sensor.bh_kuchnia_occ', 'sensor.bh_kuchnia_t', 'sensor.bh_kuchnia_h', 'light.bh_kuchnia_blat', 'light.bh_kuchnia_wyspa']}, 12, 7, 'Pokój – własny'),
    ('rooms', 'rooms', {}, 30, 8, 'Pokoje (wszystkie)'), ('roomnav', 'roomnav', {}, 30, 3, 'Pasek pokoi'), ('search', 'search', {}, 14, 3, 'Szukaj'), ('lights', 'lights', {}, 20, 9, 'Światła'),
    ('lightctl', 'lightctl', {'e': 'light.bh_salon_sufit', 'n': 'Sufit salon'}, 12, 4, 'Sterowanie światłem'),
    ('lightgrid', 'lightgrid', {'e': ['light.bh_salon_sufit', 'light.bh_salon_led', 'light.bh_salon_lampa', 'light.bh_kuchnia_blat']}, 24, 6, 'Światła – siatka'),
    ('climatectl', 'climatectl', {'e': 'climate.bh_termostat_salon', 'n': 'Salon'}, 14, 4, 'Klimat i klimatyzacja'),
    ('climatectl-panel', 'climatectl', {'e': 'climate.bh_termostat_kuba', 'lay': 'panel', 'n': 'Pokój Kuby'}, 18, 8, 'Klimat i klimatyzacja – panel'),
    ('scenes', 'scenes', {'n': 'Tryby domu', 'e': ['scene.wieczor_z_filmem', 'scene.kolacja', 'scene.dobranoc', 'scene.pobudka', 'scene.wyjscie_z_domu', 'scene.impreza']}, 20, 6, 'Sceny i tryby'), ('covers', 'covers', {'e': ['cover.bh_salon_okno', 'cover.bh_brama_wjazdowa', 'cover.bh_garaz_brama']}, 14, 8, 'Zasłony i bramy'),
    ('thermo', 'thermo', {'e': 'climate.bh_termostat_salon'}, 10, 7, 'Termostat'), ('vac', 'vac', {}, 14, 4, 'Odkurzacz'), ('air', 'air', {}, 12, 6, 'Powietrze'), ('energy', 'energy', {}, 14, 7, 'Energia'),
    ('entity', 'entity', {'e': 'sensor.bh_salon_t'}, 9, 3, 'Encja'), ('btn', 'entity', {'e': 'light.bh_salon_lampa', 'mode': 'button'}, 9, 3, 'Przycisk'),
    ('slider', 'slider', {'e': 'cover.bh_salon_taras', 'n': 'Roleta taras'}, 12, 3, 'Suwak'), 
    ('media', 'media', {'e': 'media_player.bh_tv_salon', 'pw': True}, 18, 4, 'Media'), ('notes', 'notes', {}, 16, 12, 'Powiadomienia'),
    ('cal', 'cal', {}, 16, 9, 'Kalendarz'), ('todo', 'todo', {}, 12, 8, 'Lista zadań'), ('gauge', 'gauge', {'e': 'sensor.bh_salon_t', 'min': 10, 'max': 35}, 8, 6, 'Wskaźnik'),
    ('graph', 'graph', {'e': 'sensor.bh_salon_t'}, 14, 6, 'Wykres'), ('school', 'school', {}, 16, 8, 'Szkoła'), ('fuel', 'fuel', {}, 12, 6, 'Paliwa'), ('guard', 'guard', {}, 14, 8, 'Aurora Guard'),
    ('now', 'now', {}, 32, 13, 'Na teraz'), ('week', 'week', {}, 12, 10, 'Raport tygodnia'), ('kid', 'kid', {}, 9, 5, 'Punkty dziecka'), ('qr', 'qr', {'x': 'https://example.com', 'n': 'Nasza strona'}, 7, 8, 'Kod QR'),
]


EN = '--en' in sys.argv
if EN:
    sys.argv.remove('--en')
    OUT = os.path.join(ROOT, 'docs', 'tiles-en')
EN_P = {'text': {'txt': 'Have a nice day! Living room [[sensor.bh_salon_t]]'}, 'lightctl': {'n': 'Living room ceiling'}, 'climatectl': {'n': 'Living room'}, 'climatectl-panel': {'n': 'Kuba’s room'},
        'scenes': {'n': 'Home modes'}, 'slider': {'n': 'Terrace blind'}, 'qr': {'n': 'Our website'}}   # wlasne nazwy w ustawieniach kafelkow po angielsku
EN_N = {'Baner': 'Banner', 'Puls domu': 'Home pulse', 'Wstęga domu': 'Home ribbon', 'Zegar': 'Clock', 'Zegar i żywy domek': 'Clock and living house', 'Pogoda': 'Weather', 'Żywy domek': 'Living house',
        'Alarmy': 'Alerts', 'Tekst': 'Text', 'Logo': 'Logo', 'Pokój – kafelkowy': 'Room – tile', 'Pokój – klasyczny': 'Room – classic', 'Pokój – nowoczesny': 'Room – modern', 'Pokój – stan': 'Room – status',
        'Pokój – własny': 'Room – custom', 'Pokoje (wszystkie)': 'Rooms (all)', 'Pasek pokoi': 'Room bar', 'Światła': 'Lights', 'Sterowanie światłem': 'Light control', 'Światła – siatka': 'Lights – grid',
        'Klimat i klimatyzacja': 'Climate and air conditioning', 'Klimat i klimatyzacja – panel': 'Climate and air conditioning – panel', 'Sceny i tryby': 'Scenes and modes', 'Zasłony i bramy': 'Covers and gates',
        'Termostat': 'Thermostat', 'Odkurzacz': 'Vacuum', 'Powietrze': 'Air', 'Energia': 'Energy', 'Encja': 'Entity', 'Przycisk': 'Button', 'Suwak': 'Slider', 'Media': 'Media', 'Powiadomienia': 'Notifications',
        'Kalendarz': 'Calendar', 'Lista zadań': 'To-do list', 'Wskaźnik': 'Gauge', 'Wykres': 'Graph', 'Szkoła': 'School', 'Paliwa': 'Fuel prices', 'Aurora Guard': 'Aurora Guard',
        'Na teraz': 'Right now', 'Raport tygodnia': 'Weekly report', 'Punkty dziecka': 'Child points', 'Kod QR': 'QR code'}


def shot(url, out, wait=11):
    ha.call('browser_mod', 'javascript', {'browser_id': BROWSER, 'code': "document.getElementById('aosoc')?.remove();const f=document.createElement('iframe');f.id='aosoc';f.src='" + url + "';f.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;border:0;z-index:2147483647;background:#0b1020';document.body.appendChild(f);"})
    time.sleep(wait)
    ha.call('button', 'press', {'entity_id': 'button.tablet10_take_screenshot'})
    time.sleep(5)
    rq = urllib.request.Request('http://supervisor/core/api/camera_proxy/camera.tablet10_screenshot', headers={'Authorization': 'Bearer ' + ha.TOK})
    open(out, 'wb').write(urllib.request.urlopen(rq, timeout=30).read())
    ha.call('browser_mod', 'javascript', {'browser_id': BROWSER, 'code': "document.getElementById('aosoc')?.remove()"})


def run(keys=None):
    os.makedirs(OUT, exist_ok=True)
    L = [t for t in TILES if not keys or t[0] in keys]
    batches, cur, x, y, rh = [], [], 0, 0, 0
    for t in L:   # partie, ktore mieszcza sie na jednym ekranie 48 x 32
        w, h = t[3], t[4]
        if x + w > 48:
            x, y, rh = 0, y + rh + 1, 0
        if y + h > 31 and cur:
            batches.append(cur)
            cur, x, y, rh = [], 0, 0, 0
        cur.append(t)
        x += w + 1
        rh = max(rh, h)
    if cur:
        batches.append(cur)
    for bi, B in enumerate(batches):
        g = base64.b64encode(json.dumps([[t[0], t[1], dict(t[2], **(EN_P.get(t[0], {}) if EN else {})), t[3], t[4]] for t in B], ensure_ascii=False).encode('utf-8')).decode()
        tag = 'b%d_%d' % (bi, int(time.time()))
        raw = '/tmp/aogal_%d.jpg' % bi
        shot('/local/ao-demo/one.html?motif=studio&dark=dark&lay=gal&id=' + tag + '&g=' + urllib.parse.quote(g) + ('&lang=en' if EN else ''), raw)
        time.sleep(2)
        logs = subprocess.run('ha core logs 2>&1 | grep "AOGAL %s"' % tag, shell=True, capture_output=True, text=True).stdout.strip().splitlines()
        if not logs:
            print('brak współrzędnych dla partii', bi)
            continue
        R = json.loads(logs[-1].split('AOGAL ' + tag + ' ', 1)[1].replace('\x1b[0m', ''))
        crop = "from PIL import Image\nim=Image.open('%s').convert('RGB')\nR=%s\nvw=R.pop('__vw')\nk0=im.width/vw[0]\nfor k,(x,y,w,h) in R.items():\n  c=im.crop((max(0,int((x-6)*k0)),max(0,int((y-6)*k0)),int((x+w+6)*k0),int((y+h+6)*k0)))\n  if k0>1.05: c=c.resize((int(c.width/k0*1.5),int(c.height/k0*1.5)),Image.LANCZOS)\n  c.save('/share/aogal_'+k+'.png',optimize=True)\nprint(len(R))" % ('/share/aogal_raw.jpg', json.dumps(R))
        subprocess.run(['cp', raw, '/share/aogal_raw.jpg'])
        subprocess.run(['docker', 'exec', 'homeassistant', 'python3', '-c', crop], capture_output=True)
        R.pop('__vw', None)
        for k in R:
            src = '/share/aogal_%s.png' % k
            if os.path.exists(src):
                shutil.move(src, os.path.join(OUT, k + '.png'))
        print('partia', bi + 1, '/', len(batches), ':', ', '.join(R.keys()))
    doc()


def doc():
    if EN:
        rows = ['# Aurora One tiles', '', '🇵🇱 [Wersja polska](kafelki.md)', '', 'Every tile in a sample size on a tablet (Studio theme, dark, made-up data). Descriptions and smallest sizes: [README](../README.en.md#-tiles--description-and-smallest-readable-size).', '']
        for t in TILES:
            if os.path.exists(os.path.join(OUT, t[0] + '.png')):
                rows += ['### ' + EN_N.get(t[5], t[5]), '', '<img src="tiles-en/%s.png" alt="%s" width="%d">' % (t[0], EN_N.get(t[5], t[5]), min(640, t[3] * 26)), '']
        open(os.path.join(ROOT, 'docs', 'tiles.md'), 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
        return
    rows = ['# Kafelki Aurora One', '', '🇬🇧 [English version](tiles.md)', '', 'Każdy kafelek w przykładowym rozmiarze na tablecie (motyw Studio, ciemny, zmyślone dane). Opisy i najmniejsze rozmiary: [README](../README.md#kafelki).', '']
    for t in TILES:
        if os.path.exists(os.path.join(OUT, t[0] + '.png')):
            rows += ['### ' + t[5], '', '<img src="tiles/%s.png" alt="%s" width="%d">' % (t[0], t[5], min(640, t[3] * 26)), '']
    open(os.path.join(ROOT, 'docs', 'kafelki.md'), 'w', encoding='utf-8').write('\n'.join(rows))


if __name__ == '__main__':
    import urllib.parse  # noqa: F401
    run(sys.argv[1].split(',') if len(sys.argv) > 1 else None)

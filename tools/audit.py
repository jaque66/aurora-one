#!/usr/bin/env python3
"""Audyt czytelnosci kafelkow Aurora One na Tab10 (lokalne narzedzie, wymaga integracji Aurora Test i tools/tab10).

Uzycie:  python3 tools/audit.py [tablet|phone|all]     (AO_DEV=1: wersja z galezi przez tools/devbuild.py, bez wgrywania do HA)
Rysuje kazdy typ kafelka w rozmiarze minimalnym i 1,5x wiekszym na /aurora-one-test (w pamieci przegladarki,
nic nie zapisuje) i wypisuje problemy: elementy poza kafelkiem, uciety tekst bez wielokropka, nakladajace sie elementy.
Po audycie Tab10 wraca na wygaszacz Aurora One Dash.
"""
import json
import os
import subprocess
import sys
import time

TAB10 = '/homeassistant/jarvis_generator/tools/tab10'
HERE = os.path.dirname(os.path.abspath(__file__))
P = 'testy_aurora_test_'
E = lambda d, k: f'{d}.{P}{k}'
RGB, CT, DIM, SW = E('light', 'lampa_rgb'), E('light', 'lampa_biala'), E('light', 'sciemniacz'), E('light', 'swiatlo_proste')
TV, SPK, AC, HEAT, BLIND = E('media_player', 'telewizor'), E('media_player', 'glosnik'), E('climate', 'klimatyzacja'), E('climate', 'termostat'), E('cover', 'roleta')
OCC, TMP, HUM, PM = E('binary_sensor', 'obecnosc'), E('sensor', 'temperatura'), E('sensor', 'wilgotnosc'), E('sensor', 'pm2_5')
SCN = [E('scene', 'scena_wieczor'), E('scene', 'scena_film'), E('scene', 'scena_dobranoc'), E('switch', 'tryb_goscie')]

TILES = [
    ('banner', 'banner', {'hk': 'ribbon', 'we': E('weather', 'pogoda')}), ('pulse', 'pulse', {}), ('ribbon', 'ribbon', {}), ('clock', 'clock', {}), ('clock:wx', 'clock', {'wx': True, 'we': E('weather', 'pogoda')}),
    ('clockhouse', 'clockhouse', {}), ('weather', 'weather', {'we': E('weather', 'pogoda'), 'fc': 'h', 'n': 4}), ('house', 'house', {}), ('alerts', 'alerts', {}),
    ('text', 'text', {'n': 'Dzień dobry'}), ('logo', 'logo', {}),
    ('room', 'room', {'r': 'salon', 'show': ['t', 'h', 'occ', 'light', 'clim', 'media', 'art']}), ('room:c', 'room', {'r': 'salon', 'sty': 'c'}),
    ('room:m', 'room', {'r': 'salon', 'sty': 'm'}), ('room:s', 'room', {'r': 'salon', 'sty': 's'}),
    ('room:w', 'room', {'r': 'salon', 'sty': 'w', 'wic': True, 'ex': [OCC, TMP, HUM, RGB, CT], 'exs': {OCC: 'tr', TMP: 'big', HUM: 'sub'}}),
    ('rooms', 'rooms', {}), ('roomnav', 'roomnav', {}), ('search', 'search', {}), ('lights', 'lights', {}), ('lightctl', 'lightctl', {'e': RGB}),
    ('lightgrid', 'lightgrid', {'e': [RGB, CT, DIM, SW]}), ('climatectl', 'climatectl', {'e': AC}), ('climatectl:panel', 'climatectl', {'e': AC, 'lay': 'panel'}),
    ('scenes', 'scenes', {'e': SCN}), ('covers', 'covers', {'e': [BLIND]}), ('thermo', 'thermo', {'e': HEAT}), ('vac', 'vac', {}), ('air', 'air', {}),
    ('energy', 'energy', {}), ('people', 'people', {}), ('entity', 'entity', {'e': TMP}), ('btn', 'entity', {'e': RGB, 'mode': 'button'}),
    ('slider', 'slider', {'e': BLIND}), ('alarm', 'alarm', {}), ('timers', 'timers', {}), ('media', 'media', {'e': TV, 'pw': True}),
    ('media:spk', 'media', {'e': SPK}), ('camera', 'camera', {}), ('notes', 'notes', {}), ('cal', 'cal', {}), ('todo', 'todo', {}),
    ('gauge', 'gauge', {'e': PM, 'min': 0, 'max': 75}), ('graph', 'graph', {'e': TMP}), ('school', 'school', {}), ('fuel', 'fuel', {}), ('guard', 'guard', {}), ('now', 'now', {}), ('week', 'week', {}), ('kid', 'kid', {}), ('qr', 'qr', {'x': 'WIFI:T:WPA;S:Dom Goscie;P:przyklad123;;', 'n': 'Wi-Fi'}), ('sport', 'sport', {}), ('nba', 'nba', {}),
]


def run(dev):
    only = [x for x in os.environ.get('AO_ONLY', '').split(',') if x]   # AO_ONLY=media,now: tylko wybrane kafelki
    lst = [[k, t, p, m] for (k, t, p) in TILES if not only or k in only for m in (1, 1.5)]
    src = open(os.path.join(HERE, 'audit_page.js'), encoding='utf-8').read().strip()
    tag = 'AOAUD%d' % int(time.time())
    rep = ("(L)=>{const h=W.top.document.querySelector('home-assistant').hass;const C=[];let cur='';L.forEach((s)=>{if((cur+s).length>1500){C.push(cur);cur='';}cur+=s+' ## ';});C.push(cur);"
           "C.forEach((m,i)=>h.callService('system_log','write',{message:'%s '+i+'/'+C.length+' '+m,level:'warning'}));}" % tag)
    sw = ("await (%s)(W);" % open(os.path.join(HERE, 'devswap.js'), encoding='utf-8').read().strip()) if os.environ.get('AO_DEV') else ''   # AO_DEV=1: karta z /local/ao-dev (tools/devbuild.py)
    js = "setTimeout(async()=>{%s(%s)(W,%s,%s,%s);},5000)" % (sw, src, json.dumps(dev), json.dumps(lst, ensure_ascii=False), rep)
    w, h = (1280, 800) if dev == 'tablet' else (390, 844)
    wait = 8 + int(len(lst) / (8 if dev == 'tablet' else 6) * 2.2) + 4 + (6 if os.environ.get('AO_DEV') else 0)
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-test/home', '--out', '/tmp/claude-0/x.jpg', '--wait', '3'], cwd=TAB10, capture_output=True)
    subprocess.run(['python3', 'emujs.py', str(w), str(h), '/aurora-one-test/home?device=' + dev, js, '/tmp/claude-0/x.jpg', str(wait)], cwd=TAB10, capture_output=True)
    time.sleep(3)
    logs = subprocess.run('ha core logs 2>&1 | grep %s' % tag, shell=True, capture_output=True, text=True).stdout.splitlines()
    parts = {}
    for ln in logs:
        i = ln.find(tag)
        body = ln[i + len(tag) + 1:].replace('\x1b[0m', '')
        n, rest = body.split(' ', 1)
        parts[n] = rest
    txt = ''.join(parts[k] for k in sorted(parts, key=lambda s: int(s.split('/')[0])))
    items = [x.strip() for x in txt.split(' ## ') if x.strip()]
    print('=== %s (%d problemów)' % (dev, 0 if items == ['OK – brak problemów'] else len(items)))
    for x in items:
        print(' -', x)
    return items


def shot(dev, keys, out):
    lst = [[k, t, p, m] for (k, t, p) in TILES if k in keys for m in (1, 1.5)]
    cols = 8 if dev == 'phone' else 48
    js = ("setTimeout(()=>{const fd=(r,t)=>{const x=r.querySelector(t);if(x)return x;for(const e of r.querySelectorAll('*')){if(e.shadowRoot){const y=fd(e.shadowRoot,t);if(y)return y;}}return null;};"
          "const c=fd(W.document,'aurora-one-card');const L=%s;const tiles={},pos={};let x=0,y=0,rh=0;L.forEach((it,k)=>{const T={t:it[1],p:it[2]};const mu=c._aMinU(T,%s);const w=Math.min(%d,Math.round(mu[0]*it[3])),h=Math.round(mu[1]*it[3]);if(x+w>%d){x=0;y+=rh;rh=0;}tiles['a'+k]=T;pos['a'+k]={x,y,w,h};x+=w;rh=Math.max(rh,h);});"
          "const Ly=%s?{cols:8,rh:16,pos}:{cols:48,rows:Math.max(32,y+rh),pos};c._lyOv={v:2,studio:{tiles,tablet:Ly,desktop:Ly,phone:%s?Ly:{cols:8,rh:16,pos:{}}}};c._pg.bento=null;c._pRender();},4500)"
          % (json.dumps(lst, ensure_ascii=False), json.dumps(dev), cols, cols, 'true' if dev == 'phone' else 'false', 'true' if dev == 'phone' else 'false'))
    w, h = (1280, 800) if dev == 'tablet' else (390, 844)
    subprocess.run(['python3', 'emujs.py', str(w), str(h), '/aurora-one-test/home?device=' + dev, js, out, '9'], cwd=TAB10, capture_output=True)
    print(out)


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'shot':
        shot(sys.argv[2], sys.argv[3].split(','), sys.argv[4])
        subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)
        sys.exit(0)
    devs = ['tablet', 'phone'] if (len(sys.argv) < 2 or sys.argv[1] == 'all') else [sys.argv[1]]
    for d in devs:
        run(d)
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)

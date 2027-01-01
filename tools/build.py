"""Aurora One: budowanie i instalacja karty.

Uzycie:
  python3 tools/build.py <wersja>          # dist/aurora-one-card.js + instalacja w HA (www/aurora-one + zasob Lovelace)
  python3 tools/build.py <wersja> --no-ha  # tylko dist/

Zrodlo to jeden plik src/aurora-one.js (edytowany bezposrednio). Karta nie zawiera zadnej konfiguracji domu -
pokoje i encje przychodza z konfiguracji dashboardu (Manager).
"""
import asyncio
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'aurora-one.js')
DIST = os.path.join(ROOT, 'dist', 'aurora-one-card.js')
WWW = '/homeassistant/www/aurora-one/aurora-one-card.js'
COMP = os.path.join(ROOT, 'custom_components', 'aurora_one')
HA_COMP = '/homeassistant/custom_components/aurora_one'
URL = '/local/aurora-one/aurora-one-card.js'
# dane, ktore nie moga trafic do publicznego pliku: wzorce (regex, jeden na linie) w tools/forbidden.local.txt (plik lokalny, poza repozytorium)
_FL = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'forbidden.local.txt')
FORBIDDEN = [x.strip() for x in open(_FL, encoding='utf-8').read().splitlines() if x.strip() and not x.startswith('#')] if os.path.exists(_FL) else []


def build(ver):
    s = ''.join(open(os.path.join(ROOT, 'src', f), encoding='utf-8').read() + '\n' for f in ('i18n.js', 'i18n-en-1.js', 'i18n-en-2.js', 'theme.js', 'aurora-one.js', 'icons.js', 'tiles.js', 'editor.js', 'wizard.js', 'rooms.js', 'home.js', 'household.js', 'health.js', 'bg.js', 'roompic.js', 'viewart.js', 'touch.js', 'pack.js', 'sport.js', 'now.js', 'why.js', 'qr.js', 'preset.js', 'gdweek.js', 'week.js', 'lights.js', 'people.js', 'cams.js', 'search.js', 'energy.js', 'devwin.js', 'autom.js', 'devs.js', 'system.js', 'kid.js', 'kidcard.js', 'panel.js'))   # jezyk (slownik EN) + karta + edytor + kreator + panel integracji
    bad = [p for p in FORBIDDEN if re.search(p, s)]
    if bad:
        raise SystemExit('dane prywatne w zrodle: ' + ', '.join(bad))
    out = '/* Aurora One %s */\n' % ver + s
    os.makedirs(os.path.dirname(DIST), exist_ok=True)
    open(DIST, 'w', encoding='utf-8').write(out)
    r = subprocess.run(['node', '--input-type=module', '--check'], input=out.encode(), capture_output=True)
    if r.returncode:
        raise SystemExit('blad skladni:\n' + r.stderr.decode()[-2000:])
    print('dist/aurora-one-card.js', len(out.encode()), 'B')
    # integracja: plik karty, version.json (loader) i wersja w manifest.json
    shutil.copyfile(DIST, os.path.join(COMP, 'www', 'aurora-one-card.js'))
    import gzip
    with open(DIST, 'rb') as f, gzip.open(os.path.join(COMP, 'www', 'aurora-one-card.js.gz'), 'wb', compresslevel=9) as g:   # serwer HA (aiohttp) poda wersje .gz przegladarkom
        g.write(f.read())
    import hashlib
    hh = hashlib.sha256(open(DIST, 'rb').read()).hexdigest()[:8]   # skrot zawartosci w adresie karty: ten sam numer wersji z inna zawartoscia nie trafi na stara kopie w pamieci przegladarki
    bh = hashlib.sha256()   # skrot kodu integracji - tak samo liczy go backend.py; inny niz wczytany w HA = potrzebny restart
    for f in sorted(x for x in os.listdir(COMP) if x.endswith('.py')):
        bh.update(f.encode() + b'\0' + open(os.path.join(COMP, f), 'rb').read().replace(b'\r\n', b'\n') + b'\0')
    json.dump({'v': ver + '-' + hh, 'b': bh.hexdigest()[:12]}, open(os.path.join(COMP, 'www', 'version.json'), 'w'))
    mf = os.path.join(COMP, 'manifest.json'); m = json.load(open(mf)); m['version'] = re.sub(r'^(\d+(?:\.\d+){2,3}).*', r'\1', ver); open(mf, 'w').write(json.dumps(m, indent=2) + '\n')


async def install(ver):
    import websockets
    ws = await websockets.connect('ws://supervisor/core/websocket', max_size=None)
    await ws.recv()
    await ws.send(json.dumps({'type': 'auth', 'access_token': os.environ['SUPERVISOR_TOKEN']}))
    await ws.recv()
    n = [0]

    async def call(m):
        n[0] += 1
        m['id'] = n[0]
        await ws.send(json.dumps(m))
        while True:
            r = json.loads(await ws.recv())
            if r.get('id') == n[0]:
                return r
    url = '%s?v=%s' % (URL, ver)
    res = (await call({'type': 'lovelace/resources'}))['result']
    ex = [x for x in res if 'aurora-one-card.js' in x['url']]
    if os.path.isdir(HA_COMP):   # karta laduje sie przez integracje - zasob Lovelace niepotrzebny (podwojne ladowanie)
        for x in ex:
            await call({'type': 'lovelace/resources/delete', 'resource_id': x['id']})
        print('integracja laduje karte; zasob Lovelace usuniety' if ex else 'integracja laduje karte (bez zasobu Lovelace)')
        await ws.close()
        return
    if ex:
        r = await call({'type': 'lovelace/resources/update', 'resource_id': ex[0]['id'], 'url': url, 'res_type': 'module'})
    else:
        r = await call({'type': 'lovelace/resources/create', 'url': url, 'res_type': 'module'})
    print('zasob Lovelace:', url, 'ok' if r.get('success') else r)
    await ws.close()


if __name__ == '__main__':
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    ver = sys.argv[1]
    if not re.match(r'\d+\.\d+\.\d+', ver):
        raise SystemExit('zly numer wersji: ' + ver + '\n' + __doc__)
    build(ver)
    try:
        br = subprocess.run(['git', 'rev-parse', '--abbrev-ref', 'HEAD'], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    except Exception:
        br = ''
    if br == 'v2' and '--install' not in sys.argv and '--no-ha' not in sys.argv:   # galaz 2.0: bez instalacji w HA (chyba ze --install)
        print('gałąź v2: zbudowano bez instalacji w Home Assistancie (wgranie: --install)')
        sys.argv.append('--no-ha')
    if '--no-ha' not in sys.argv:
        os.makedirs(os.path.dirname(WWW), exist_ok=True)
        shutil.copyfile(DIST, WWW)
        if os.path.isdir(HA_COMP) or '--integration' in sys.argv:   # integracja zainstalowana w HA: kopia komponentu (karta laduje sie przez loader integracji)
            shutil.copytree(COMP, HA_COMP, dirs_exist_ok=True, ignore=shutil.ignore_patterns('__pycache__'))
            print('integracja:', HA_COMP, ver)
        asyncio.run(install(ver))

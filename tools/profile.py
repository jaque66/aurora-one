#!/usr/bin/env python3
"""Profil rysowania ekranu glownego na tablecie testowym (lokalne narzedzie, etap 1 planu 2.0).
Uzycie: python3 tools/profile.py [adres] [tablet|phone]   (adres: dashboard albo /local/ao-demo/one.html)
Pokazuje: czas JS, czas stylu i ukladu (wymuszony), czas do klatki, liczbe regul CSS i najdrozsze metody."""
import json
import os
import subprocess
import sys
import time

TAB10 = '/homeassistant/jarvis_generator/tools/tab10'
HERE = os.path.dirname(os.path.abspath(__file__))


def run(url='/local/ao-demo/one.html', dev='tablet'):
    w, h = (390, 844) if dev == 'phone' else (1280, 800)
    src = open(os.path.join(HERE, 'profile_page.js'), encoding='utf-8').read().strip()
    tag = 'AOPROF%d' % int(time.time())
    js = ("const fd=(r,t)=>{const x=r.querySelector(t);if(x)return x;for(const e of r.querySelectorAll('*')){if(e.shadowRoot){const y=fd(e.shadowRoot,t);if(y)return y;}}return null;};"
          "setTimeout(async()=>{const c=%s;" % ("await (%s)(W)" % open(os.path.join(HERE, 'devswap.js'), encoding='utf-8').read().strip() if os.environ.get('AO_DEV') else "fd(W.document,'aurora-one-card')") + "const hh=W.top.document.querySelector('home-assistant').hass;(%s)(W,c,(o)=>hh.callService('system_log','write',{message:'%s '+JSON.stringify(o),level:'warning'}));},9000)" % (src, tag))
    full = url if url.startswith('/') else '/%s/home?device=%s' % (url, dev)
    subprocess.run(['python3', 'emujs.py', str(w), str(h), full, js, '/tmp/claude-0/x.jpg', '22'], cwd=TAB10, capture_output=True)
    time.sleep(3)
    out = subprocess.run('ha core logs 2>&1 | grep "%s"' % tag, shell=True, capture_output=True, text=True).stdout.strip().splitlines()
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)
    if not out:
        print('brak wyniku')
        return
    r = json.loads(out[-1].split(tag + ' ', 1)[1].replace('\x1b[0m', ''))
    print('JS: %(js_ms)s ms | styl+układ: %(style_layout_ms)s ms | do klatki: %(frame_ms)s ms | DOM: %(dom)s | reguł CSS: %(css_rules)s' % r)
    for k, ms, n in r['top']:
        print('  %-14s %5d ms  ×%d' % (k, ms, n))


if __name__ == '__main__':
    a = sys.argv[1:]
    run(a[0] if a else '/local/ao-demo/one.html', a[1] if len(a) > 1 else 'tablet')

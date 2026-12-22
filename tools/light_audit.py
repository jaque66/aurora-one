#!/usr/bin/env python3
"""Przeglad jasnych motywow na Tab10 (lokalne narzedzie): widoki, kafelki, okna.
Uzycie: python3 tools/light_audit.py [studio|material|winter] [dashboard | /local/ao-dev/demo/one.html]
Wynik: lista problemow dla kazdego scenariusza (T = slaby kontrast, G = niewidoczne tlo / obramowanie).
Nic nie zapisuje; Tab10 wraca na wygaszacz Aurora One Dash."""
import json
import os
import subprocess
import sys
import time

TAB10 = '/homeassistant/jarvis_generator/tools/tab10'
HERE = os.path.dirname(os.path.abspath(__file__))
VIEWS = ['pogoda', 'kalendarz', 'szkola', 'klimat', 'powietrze', 'baterie', 'multimedia', 'radio', 'tv', 'historia', 'serwer', 'automatyzacje', 'ogrzewanie', 'bramy', 'odkurzacz', 'energia', 'ustawienia', 'zadania', 'guard', 'asystent']


def steps(dash):
    S = [['ekran główny', "c._pCloseV&&c._vw&&c._pCloseV();", 2500], ['menu Więcej', "c._stoMore=true;c._pg.bento=null;c._pRender();", 2000], ['zamknij menu', "c._stoMore=false;c._pg.bento=null;c._pRender();", 800]]
    S += [['widok ' + v, "c._pOpen('%s');" % v, 3200] for v in VIEWS]
    S += [['widok pokoju', "c._pCloseV&&c._pCloseV();c._pOpen('pokoj', (c._roomsL()[0]||{}).id);", 3200], ['zamknij widok', "c._pCloseV&&c._pCloseV();", 1200]]
    S += [['okno światła', "const e=Object.keys(c._hass.states).find(x=>/^light\\./.test(x)&&c._hass.states[x].attributes.supported_color_modes&&c._hass.states[x].attributes.supported_color_modes.some(m=>/hs|rgb|xy/.test(m)));if(e)c._aLpOpen(e);", 2200], ['zamknij światło', "c._aLpClose&&c._aLpClose();", 600],
          ['okno klimatu', "const e=Object.keys(c._hass.states).find(x=>/^climate\\./.test(x));if(e)c._aCpOpen(e);", 2200], ['zamknij klimat', "c._aCpClose&&c._aCpClose();", 600],
          ['okno pokoju', "c._aRsOpen((c._roomsL()[0]||{}).id);", 2200], ['zamknij pokój', "c._aRsClose();", 600],
          ['potwierdzenie', "const e=Object.keys(c._hass.states).find(x=>/^lock\\./.test(x));if(e)c._aConfAsk('lock','unlock',{entity_id:e});", 1500], ['zamknij potwierdzenie', "const o=c.shadowRoot.querySelector('.aoconf');if(o)o.remove();", 500],
          ['harmonogram', "c._aLs=c._aLs||{locks:{}};const e=(c._pLocks()[0]||{}).e||Object.keys(c._hass.states).find(x=>/^input_boolean\\./.test(x));if(e)c._aLsOpen(e);", 1800], ['zamknij harmonogram', "const o=c.shadowRoot.querySelector('.aolsw');if(o)o.remove();", 500]]
    return S


def run(motif='studio', dash='aurora-one-dash'):
    src = open(os.path.join(HERE, 'light_page.js'), encoding='utf-8').read().strip()
    tag = 'AOLA%d' % int(time.time())
    st = steps(dash)
    js = ("const fd=(r,t)=>{const x=r.querySelector(t);if(x)return x;for(const e of r.querySelectorAll('*')){if(e.shadowRoot){const y=fd(e.shadowRoot,t);if(y)return y;}}return null;};"
          "setTimeout(()=>{" + ("W.__aoPath=1;" if os.environ.get('AO_PATH') else '') + "const c=fd(W.document,'aurora-one-card');c._pStoDark=()=>false;c._aMotif=()=>'%s';c._pg.bento=null;c._pRender();const h=W.top.document.querySelector('home-assistant').hass;"
          "(%s)(W,c,%s,'%s',(n,L)=>h.callService('system_log','write',{message:'%s '+n+' || '+JSON.stringify(L),level:'warning'}));},4500)" % (motif, src, json.dumps(st, ensure_ascii=False), motif, tag))
    wait = 6 + int(sum(x[2] for x in st) / 1000 * 1.25) + 8
    if dash.startswith('/'):   # strona (np. demo z wersja rozwojowa: /local/ao-dev/demo/one.html) - w ramce na biezacym dashboardzie
        subprocess.run(['python3', 'emujs.py', '1280', '800', dash + ('&' if '?' in dash else '?') + 'v=%d' % time.time(), js, '/tmp/claude-0/x.jpg', str(wait)], cwd=TAB10, capture_output=True)
    else:
        subprocess.run(['python3', 'shot.py', '--reload', '--url', '/%s/home' % dash, '--out', '/tmp/claude-0/x.jpg', '--wait', '3'], cwd=TAB10, capture_output=True)
        subprocess.run(['python3', 'emujs.py', '1280', '800', '/%s/home?device=tablet' % dash, js, '/tmp/claude-0/x.jpg', str(wait)], cwd=TAB10, capture_output=True)
    time.sleep(3)
    out = subprocess.run('ha core logs 2>&1 | grep "%s"' % tag, shell=True, capture_output=True, text=True).stdout.splitlines()
    print('##### motyw %s (jasny) – %s' % (motif, dash))
    for ln in out:
        body = ln.split(tag + ' ', 1)[1].replace('\x1b[0m', '')
        n, L = body.split(' || ', 1)
        L = json.loads(L)
        if L:
            print('=== ' + n)
            for x in L:
                print('    ' + x)
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    run(a[0] if a else 'studio', a[1] if len(a) > 1 else 'aurora-one-dash')

#!/usr/bin/env python3
"""Kontrola kontrastu widokow w jasnym (albo ciemnym) motywie na Tab10 (lokalne narzedzie).
Uzycie: python3 tools/contrast.py [light|dark] [dashboard] [widok1,widok2,...]
Dla kazdego widoku wypisuje elementy (tekst < 3:1, ikony < 2,2:1) z najnizszym kontrastem wzgledem tla.
Nic nie zapisuje; po zakonczeniu Tab10 wraca na wygaszacz Aurora One Dash.
"""
import json
import os
import subprocess
import sys
import time

TAB10 = '/homeassistant/jarvis_generator/tools/tab10'
HERE = os.path.dirname(os.path.abspath(__file__))
VIEWS = ['home', 'pogoda', 'kalendarz', 'szkola', 'klimat', 'powietrze', 'baterie', 'multimedia', 'radio', 'tv', 'historia', 'serwer', 'automatyzacje', 'odkurzacz', 'energia', 'ustawienia', 'zadania', 'pokoj']


def run(mode='light', dash='aurora-one-dash', views=None, motif=None):
    src = open(os.path.join(HERE, 'contrast_page.js'), encoding='utf-8').read().strip()
    res = {}
    for v in views or VIEWS:
        tag = 'AOCTR%d' % int(time.time() * 1000)
        op = "" if v == 'home' else ("c._pOpen('pokoj','salon');" if v == 'pokoj' else "c._pOpen('%s');" % v)
        mo = ("c._aMotif=()=>'%s';" % motif) if motif else ''
        js = ("const fd=(r,t)=>{const x=r.querySelector(t);if(x)return x;for(const e of r.querySelectorAll('*')){if(e.shadowRoot){const y=fd(e.shadowRoot,t);if(y)return y;}}return null;};"
              "setTimeout(()=>{const c=fd(W.document,'aurora-one-card');c._pStoDark=()=>%s;%sc._pg.bento=null;c._pRender();setTimeout(()=>{%s setTimeout(()=>{const R=c.shadowRoot.getElementById('vw');const rt=(R&&R.offsetParent!==null&&R.querySelector('.vc,.st,.vh'))?R:c.shadowRoot.getElementById('root');"
              "(%s)(rt,3,(L)=>{const h=W.top.document.querySelector('home-assistant').hass;h.callService('system_log','write',{message:'%s '+JSON.stringify(L.slice(0,12)),level:'warning'});});},1800);},900);},4000)"
              % ('false' if mode == 'light' else 'true', mo, op, src, tag))
        subprocess.run(['python3', 'emujs.py', '1280', '800', '/%s/home?device=tablet' % dash, js, '/tmp/claude-0/x.jpg', '11'], cwd=TAB10, capture_output=True)
        time.sleep(2)
        lg = subprocess.run('ha core logs 2>&1 | grep %s' % tag, shell=True, capture_output=True, text=True).stdout.strip().splitlines()
        L = json.loads(lg[-1].split(tag + ' ', 1)[1].replace('\x1b[0m', '')) if lg else ['(brak wyniku)']
        res[v] = L
        print('=== %s (%d)' % (v, len(L)))
        for x in L:
            print('   ', x)
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)
    return res


if __name__ == '__main__':
    a = sys.argv[1:]
    run(a[0] if a else 'light', a[1] if len(a) > 1 else 'aurora-one-dash', a[2].split(',') if len(a) > 2 else None)

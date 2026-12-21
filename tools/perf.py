#!/usr/bin/env python3
"""Pomiar wydajnosci karty na tablecie testowym (etap 0 planu 2.0; lokalne narzedzie).
Uzycie: python3 tools/perf.py [dashboard] [tablet|phone] [powtorzen] [etykieta]
Wynik dopisywany do docs/v2/PERF-BASELINE.md. Nic nie zmienia na dashboardzie."""
import datetime
import json
import os
import subprocess
import sys
import time

TAB10 = '/homeassistant/jarvis_generator/tools/tab10'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'v2', 'PERF-BASELINE.md')
VIEWS = ['pogoda', 'multimedia', 'klimat', 'ustawienia', 'radio']

JS = r"""
const fd=(r,t)=>{const x=r.querySelector(t);if(x)return x;for(const e of r.querySelectorAll('*')){if(e.shadowRoot){const y=fd(e.shadowRoot,t);if(y)return y;}}return null;};
const h=W.top.document.querySelector('home-assistant').hass, LOG=(o)=>h.callService('system_log','write',{message:'%TAG% '+JSON.stringify(o),level:'warning'});
const raf2=()=>new Promise((r)=>W.requestAnimationFrame(()=>W.requestAnimationFrame(r))), wait=(ms)=>new Promise((r)=>setTimeout(r,ms));
let lcp=0; try{ new W.PerformanceObserver((l)=>{for(const e of l.getEntries()) lcp=Math.max(lcp,e.startTime);}).observe({type:'largest-contentful-paint',buffered:true}); }catch(e){}
setTimeout(async()=>{ const c=%DEVSWAP%; const P=W.performance, R={};
  if (W.__aoIcp && %SEED%) { try { const o=JSON.parse(W.top.localStorage.getItem('aone_icp')||'{}'); Object.keys(o).forEach((k)=>W.__aoIcp.set(k,o[k])); R.seeded=Object.keys(o).length; } catch(e){} }
  const res=P.getEntriesByType('resource').find((e)=>/aurora-one-card\.js/.test(e.name)); if(res) R.js={ms:Math.round(res.duration), kb:Math.round((res.transferSize||res.encodedBodySize||0)/1024), raw_kb:Math.round((res.decodedBodySize||0)/1024)};
  const nav=P.getEntriesByType('navigation')[0]; if(nav) R.load_ms=Math.round(nav.loadEventEnd||nav.domComplete||0); R.lcp_ms=Math.round(lcp);
  const t=[]; for(let i=0;i<5;i++){ c._pg.bento=null; const t0=P.now(); c._pRender(); await raf2(); t.push(P.now()-t0); await wait(150);} R.home_render_ms=Math.round(t.reduce((a,b)=>a+b,0)/t.length);
  const hs=[]; for(let i=0;i<20;i++){ const t0=P.now(); c.hass=c._hass; hs.push(P.now()-t0);} R.hass_set_ms=+(hs.reduce((a,b)=>a+b,0)/hs.length).toFixed(1);
  R.views={}; for(const v of %VIEWS%){ const t0=P.now(); try{ c._pOpen(v); }catch(e){} await raf2(); R.views[v]=Math.round(P.now()-t0); await wait(700); try{ c._pCloseV(); }catch(e){} await wait(400); }
  { const t0=P.now(); try{ const rr=(c._roomsL()[0]||{}).id; c._pOpen('pokoj', rr);}catch(e){} await raf2(); R.views['pokoj']=Math.round(P.now()-t0); await wait(500); try{ c._pCloseV(); }catch(e){} }
  if(P.memory) R.heap_mb=Math.round(P.memory.usedJSHeapSize/1048576);
  R.dom=c.shadowRoot.querySelectorAll('*').length; LOG(R); }, 9000);
"""


def run(dash='aurora-one-dash', dev='tablet', n=3, label=''):
    w, hgt = (390, 844) if dev == 'phone' else (1280, 800)
    res = []
    for i in range(n):
        tag = 'AOPERF%d' % int(time.time())
        js = JS.replace('%DEVSWAP%', ("await (%s)(W)" % open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'devswap.js'), encoding='utf-8').read().strip()) if os.environ.get('AO_DEV') else "fd(W.document,'aurora-one-card')").replace('%TAG%', tag).replace('%VIEWS%', json.dumps(VIEWS)).replace('%SEED%', 'true' if os.environ.get('AO_SEED') else 'false')
        url = dash if dash.startswith('/') else '/%s/home?device=%s' % (dash, dev)   # albo pelny adres (np. demo: /local/ao-demo/one.html)
        subprocess.run(['python3', 'emujs.py', str(w), str(hgt), url, js, '/tmp/claude-0/x.jpg', '34'], cwd=TAB10, capture_output=True)
        time.sleep(3)
        out = subprocess.run('ha core logs 2>&1 | grep "%s"' % tag, shell=True, capture_output=True, text=True).stdout.strip().splitlines()
        if out:
            res.append(json.loads(out[-1].split(tag + ' ', 1)[1].replace('\x1b[0m', '')))
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)
    if not res:
        print('brak wynikow')
        return
    med = lambda L: sorted(L)[len(L) // 2]
    g = lambda f: med([f(r) for r in res if f(r) is not None])
    row = {'js_ms': g(lambda r: (r.get('js') or {}).get('ms')), 'js_kb': g(lambda r: (r.get('js') or {}).get('kb')), 'raw_kb': g(lambda r: (r.get('js') or {}).get('raw_kb')), 'lcp': g(lambda r: r.get('lcp_ms')), 'home': g(lambda r: r.get('home_render_ms')), 'hass': g(lambda r: r.get('hass_set_ms')), 'heap': g(lambda r: r.get('heap_mb')), 'dom': g(lambda r: r.get('dom'))}
    vw = {k: g(lambda r, k=k: (r.get('views') or {}).get(k)) for k in VIEWS + ['pokoj']}
    ver = os.environ.get('AO_VER') or json.load(open(os.path.join(ROOT, 'custom_components', 'aurora_one', 'www', 'version.json')))['v']
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    new = not os.path.exists(OUT)
    with open(OUT, 'a', encoding='utf-8') as f:
        if new:
            f.write('# Pomiary wydajności (etap 0 planu 2.0)\n\nTablet testowy (słabszy), przeglądarka kiosku. Mediana z kilku przebiegów; `tools/perf.py`.\n\n'
                    '| Data | Wersja | Urządzenie | Etykieta | Karta (pobranie / rozmiar / po rozpakowaniu) | LCP | Ekran główny – narysowanie | Aktualizacja stanów | Widoki: ' + ', '.join(VIEWS + ['pokój']) + ' | Pamięć JS | Elementów DOM |\n|---|---|---|---|---|---:|---:|---:|---|---:|---:|\n')
        f.write('| %s | %s | %s | %s | %s ms / %s KB / %s KB | %s ms | %s ms | %s ms | %s | %s MB | %s |\n' % (datetime.date.today().isoformat(), ver, dev, label or '-', row['js_ms'], row['js_kb'], row['raw_kb'], row['lcp'], row['home'], row['hass'], ' / '.join('%s ms' % vw[k] for k in VIEWS + ['pokoj']), row['heap'], row['dom']))
    print(json.dumps({'n': len(res), 'row': row, 'views': vw}, ensure_ascii=False))


if __name__ == '__main__':
    a = sys.argv[1:]
    run(a[0] if a else 'aurora-one-dash', a[1] if len(a) > 1 else 'tablet', int(a[2]) if len(a) > 2 else 3, a[3] if len(a) > 3 else '')

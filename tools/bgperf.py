#!/usr/bin/env python3
"""Plynnosc tla z grafika na tablecie testowym (lokalne narzedzie, 2.1).
Uzycie: python3 tools/bgperf.py   -> trzy warianty na tym samym ekranie: bez tla, tlo bez szkla, tlo ze szklem.
Mierzy odstepy miedzy klatkami podczas przewijania widoku i podczas otwierania widoku. Tlo ustawiane tylko w pamieci strony (nic nie zapisuje)."""
import json
import subprocess
import sys
import time

TAB10 = '/homeassistant/jarvis_generator/tools/tab10'
JS = r"""
const W=window;
const fd=(r,t)=>{const x=r.querySelector(t);if(x)return x;for(const e of r.querySelectorAll('*')){if(e.shadowRoot){const y=fd(e.shadowRoot,t);if(y)return y;}}return null;};
const h=W.top.document.querySelector('home-assistant').hass, LOG=(o)=>h.callService('system_log','write',{message:'%TAG% '+JSON.stringify(o),level:'warning'});
const wait=(ms)=>new Promise((r)=>setTimeout(r,ms));
setTimeout(async()=>{ const c=fd(W.document,'aurora-one-card'), rt=c.shadowRoot.getElementById('root'), R={idle:null, vis:document.visibilityState, lite:c._liteU(), cls:rt.className.slice(0,80)};
  const rec=async(ms,step)=>{ const D=[]; let p=0; const t0=W.performance.now(); await new Promise((res)=>{ const f=(t)=>{ if(p) D.push(t-p); p=t; if(step) step((t-t0)/ms); if(t-t0<ms) W.requestAnimationFrame(f); else res(); }; W.requestAnimationFrame(f); });
    D.sort((a,b)=>a-b); return {fps:Math.round(1000*D.length/D.reduce((a,b)=>a+b,0)), p95:Math.round(D[Math.floor(D.length*.95)]), max:Math.round(D[D.length-1])}; };
  const css=W.document.createElement('style'); c.shadowRoot.appendChild(css); const orig=c._aBg.bind(c); c._liteU=()=>false;
  R.idle=await rec(1500);
  for (const m of ['bez','tlo','szklo','bez','tlo','szklo']) {
    c._aBg=()=>Object.assign({},orig(),{src:m==='bez'?'':'builtin:zorza',dim:35,blur:0,op:60}); rt.classList.remove('lite'); c._aBgApply(rt); rt.classList.remove('lite');
    css.textContent=m==='tlo'?'#root *{backdrop-filter:none !important;-webkit-backdrop-filter:none !important}':''; await wait(1200);
    const o=await rec(1200,(()=>{let d=0;return()=>{if(!d){d=1;c._pOpen('%VIEW%');}};})()); await wait(500); const vb=[...c.shadowRoot.querySelectorAll('*')].filter((e)=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.clientHeight>300).sort((a,b)=>(b.scrollHeight-b.clientHeight)-(a.scrollHeight-a.clientHeight))[0]||c.shadowRoot.getElementById('vb'); R.sc=vb.id||vb.className;
    const s=await rec(2500,(x)=>{ vb.scrollTop=(vb.scrollHeight-vb.clientHeight)*(0.5-0.5*Math.cos(x*Math.PI*4)); }); R.bg=rt.classList.contains('aobg'); R.sh=vb.scrollHeight-vb.clientHeight; (R[m]=R[m]||[]).push({otw:o,przew:s}); try{c._pCloseV();}catch(e){} await wait(400); }
  c._aBg=orig; delete c._liteU; css.remove(); c._aBgApply(rt); LOG(R); }, 4000);
"""

if __name__ == '__main__':
    tag = 'AOBGP%d' % int(time.time())
    sys.path.insert(0, TAB10)
    import ha   # bezposrednio na stronie dashboardu testowego (ramka emulacji zanizala liczbe klatek)
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-test/home', '--out', '/tmp/claude-0/x.jpg', '--wait', '4'], cwd=TAB10, capture_output=True)
    ha.call('browser_mod', 'javascript', {'browser_id': 'browser_mod_ded3dd28_3299bf48', 'code': JS.replace('%TAG%', tag).replace('%VIEW%', 'pogoda')})
    time.sleep(48)
    out = subprocess.run('ha core logs 2>&1 | grep "%s"' % tag, shell=True, capture_output=True, text=True).stdout.strip().splitlines()
    print(json.dumps(json.loads(out[-1].split(tag + ' ', 1)[1].replace('\x1b[0m', '')), ensure_ascii=False, indent=1) if out else 'brak wynikow')
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)

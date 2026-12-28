#!/usr/bin/env python3
"""Obciazenie Tab10 na zywo (bez ramki): python3 tools/live.py home|sv|views
home/sv: 25 s spoczynku - klatki, dlugie zadania, koszt set hass i rysowania, dzialajace animacje. views: czas otwarcia widokow. Nic nie zapisuje."""
import json, subprocess, sys, time
T = '/homeassistant/jarvis_generator/tools/tab10'
sys.path.insert(0, T)
import ha
M = sys.argv[1] if len(sys.argv) > 1 else 'home'
TAG = 'AOLIVE%d' % int(time.time())
JS = r"""
const P=performance, MODE='%M%', wait=(ms)=>new Promise((r)=>setTimeout(r,ms)), raf2=()=>new Promise((r)=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const hh=()=>document.querySelector('home-assistant').hass, LOG=(o)=>hh().callService('system_log','write',{message:'%TAG% '+JSON.stringify(o),level:'warning'});
const all=[]; (function w(r){for(const e of r.querySelectorAll('*')){if(/^AURORA/.test(e.tagName))all.push(e);if(e.shadowRoot)w(e.shadowRoot);}})(document);
(async()=>{ try{ const R={n:all.map((e)=>e.tagName.toLowerCase()),path:location.pathname}, c=all.find((e)=>e.tagName==='AURORA-ONE-CARD')||all[0]; if(!c){LOG({err:'brak karty',path:location.pathname});return;}
 const ani=(rt)=>{const o={};(rt.getAnimations?rt.getAnimations({subtree:true}):[]).filter((a)=>a.playState==='running').forEach((a)=>{const e=a.effect&&a.effect.target;const k=(a.animationName||a.transitionProperty||'?')+' '+(a.effect.pseudoElement||'')+(e?(e.id?'#'+e.id:'')+'.'+String(e.className.baseVal??e.className).slice(0,24):'');o[k]=(o[k]||0)+1;});return o;};
 if(MODE==='views'){ R.v={}; for(let k=0;k<2;k++) for(const v of ['pogoda','klimat','multimedia','swiatla','osoby','sport','zadania','kalendarz','szkola','radio','ustawienia','energia']){ const t0=P.now(); c._pOpen(v); const t1=P.now(); void c.shadowRoot.getElementById('vb').offsetHeight; const t2=P.now(); await raf2(); (R.v[v]=R.v[v]||[]).push([Math.round(t1-t0),Math.round(t2-t1),Math.round(P.now()-t0)]); await wait(500); const t3=P.now(); c._pCloseV(); await raf2(); R.v[v].push('z'+Math.round(P.now()-t3)); await wait(500);} LOG(R); return; }
 if(MODE==='vprof'){ let cur=null; const X={}; const names=new Set(); let o=Object.getPrototypeOf(c); while(o&&o!==HTMLElement.prototype){Object.getOwnPropertyNames(o).forEach((k)=>{const d=Object.getOwnPropertyDescriptor(o,k);if(typeof d.value==='function'&&k!=='constructor')names.add(k);});o=Object.getPrototypeOf(o);}
  const st=[]; names.forEach((k)=>{ if(/^(_s|_n|_aVis|_liteU)$/.test(k))return; const f=c[k]; c[k]=function(...a){ const fr={c:0}; st.push(fr); const t0=P.now(); try{return f.apply(this,a);}finally{ const d=P.now()-t0; st.pop(); if(st.length)st[st.length-1].c+=d; if(cur){const q=cur[k]=cur[k]||[0,0,0]; q[0]+=d-fr.c; q[1]+=d; q[2]++;} } }; });
  const top=(o)=>Object.keys(o).sort((a,b)=>o[b][0]-o[a][0]).slice(0,9).map((k)=>k+' '+o[k].map((x)=>Math.round(x)).join('/')).join(', ');
  for(const v of ['pogoda','sport','osoby','ustawienia','swiatla','radio']){ c._pOpen(v); await wait(500); c._pCloseV(); await wait(500); cur={}; c._pOpen(v); await raf2(); X[v]=top(cur); await wait(500); cur={}; c._pCloseV(); await raf2(); await wait(300); X[v+'_z']=top(cur); cur=null; await wait(400);} names.forEach((k)=>{delete c[k];}); LOG(X); return; }
 if(MODE==='why'){ const X=[], f=c._pRender.bind(c), t0=P.now(); let prev=c._aDep, last=0; c._pRender=function(){ const st=c._hass.states, D=c._aDep, ch=D?[...D.used].filter((k)=>st[k]!==D.st[k]).map((k)=>k+':'+((D.st[k]||{}).state||'')+'>'+((st[k]||{}).state||'')):['?'], bento=c.shadowRoot.getElementById('bento'), hs=(bento._aHs||[]).slice(), ids=(bento._aIds||'').split(','); const r=f(); const h2=bento._aHs||[]; const T=ids.filter((id,i)=>hs[i]!==h2[i]); let df=''; const i0=ids.indexOf(T[0]); if(i0>=0){const A=hs[i0]||'',B=h2[i0]||''; let i=0; while(i<A.length&&A[i]===B[i])i++; df=B.slice(Math.max(0,i-60),i+40);} X.push([Math.round((P.now()-t0)/100)/10, ch.slice(0,6), D?Object.keys(st).length-D.n:0, T.length, T.slice(0,6).map((id)=>{const q=bento.querySelector('.st[data-tid="'+id+'"]');return q?q.className.replace(/cq\S+/g,'').trim().slice(0,22):id;}), df]); return r; }; await wait(34000); delete c._pRender; LOG(X); return; }
 const LT=[]; let po; try{po=new PerformanceObserver((l)=>l.getEntries().forEach((e)=>LT.push(Math.round(e.duration))));po.observe({entryTypes:['longtask']});}catch(e){}
 const Tm={},N={},und=[]; const own=(o,k)=>{while(o&&!Object.prototype.hasOwnProperty.call(o,k))o=Object.getPrototypeOf(o);return o;};
 for(const x of new Set(all.map((e)=>e))){ const tn=x.tagName.toLowerCase().replace('aurora-','')+':'; const names=new Set(); let o=Object.getPrototypeOf(x); while(o&&o!==HTMLElement.prototype){Object.getOwnPropertyNames(o).forEach((k)=>{const d=Object.getOwnPropertyDescriptor(o,k);if(typeof d.value==='function'&&k!=='constructor')names.add(k);});o=Object.getPrototypeOf(o);}
  names.forEach((k)=>{ if(/^(_s|_n|_aVis|_aMz|_liteU)$/.test(k))return; const f=x[k]; if(typeof f!=='function')return; const q=tn+k; x[k]=function(...a){const t0=P.now();try{return f.apply(this,a);}finally{Tm[q]=(Tm[q]||0)+P.now()-t0;N[q]=(N[q]||0)+1;}}; und.push(()=>{delete x[k];}); });
  const po2=own(x,'hass'),d=po2&&Object.getOwnPropertyDescriptor(po2,'hass'); if(d&&d.set){Object.defineProperty(x,'hass',{configurable:true,get:d.get?()=>d.get.call(x):()=>x._hass,set:(v)=>{const t0=P.now();d.set.call(x,v);const q=tn+'SET';Tm[q]=(Tm[q]||0)+P.now()-t0;N[q]=(N[q]||0)+1;}});und.push(()=>{delete x.hass;});} }
 let nev=0; const cn=hh().connection, un=await cn.subscribeEvents(()=>{nev++;},'state_changed'); let mut=0; const mo=[]; all.forEach((x)=>{const m=new MutationObserver((l)=>{mut+=l.length;});m.observe(x.shadowRoot,{subtree:true,childList:true,attributes:true,characterData:true});mo.push(m);});
 const D=[]; let p=0,go=true; const f=(t)=>{if(p)D.push(t-p);p=t;if(go)requestAnimationFrame(f);}; await wait(500); requestAnimationFrame(f); const S=P.now(); await wait(25000); go=false; const el=P.now()-S; und.forEach((u)=>u()); mo.forEach((m)=>m.disconnect()); po&&po.disconnect(); un();
 const s=D.slice().sort((a,b)=>a-b); R.fps=+(1000*D.length/D.reduce((a,b)=>a+b,0)).toFixed(1); R.p95=Math.round(s[Math.floor(s.length*.95)]); R.max=Math.round(s[s.length-1]); R.jank50=D.filter((x)=>x>50).length; R.long=[LT.length,LT.reduce((a,b)=>a+b,0),Math.max(0,...LT)]; R.ev=nev; R.mut=mut; R.sek=Math.round(el/1000);
 R.top=Object.keys(Tm).sort((a,b)=>Tm[b]-Tm[a]).slice(0,22).map((k)=>[k,Math.round(Tm[k]),N[k]]); R.ani=all.map((x)=>ani(x.shadowRoot)); R.dom=all.map((x)=>x.shadowRoot.querySelectorAll('*').length); R.lite=c._liteU?c._liteU():null; R.skip=c._aDepN; R.heap=P.memory?Math.round(P.memory.usedJSHeapSize/1048576):0; R.dpr=devicePixelRatio; R.cpu=navigator.hardwareConcurrency; R.ua=navigator.userAgent.match(/Chrome\/[\d.]+/)?.[0]; LOG(R);
}catch(e){LOG({err:String(e&&e.stack||e).slice(0,600)});} })();
"""
url = '/aurora-one-dash/' + ('wygaszacz' if M == 'sv' else 'home')
import re
B = re.search(r'BID = "([^"]+)', open(T + '/shot.py').read()).group(1)   # identyfikator przegladarki tabletu tylko w lokalnym narzedziu
def go(u, w):   # przejscie z przeladowaniem, bez zrzutu ekranu
    ha.call('browser_mod', 'javascript', {'browser_id': B, 'code': "setTimeout(()=>{location.href='%s'},50)" % u}); time.sleep(w)
go(url, 14)
ha.call('browser_mod', 'javascript', {'browser_id': B, 'code': JS.replace('%TAG%', TAG).replace('%M%', M)})
time.sleep(38 if M in ('views','vprof','why') else 29)
r = ''
for _ in range(4):
    r = subprocess.run('ha core logs 2>&1 | grep "%s"' % TAG, shell=True, capture_output=True, text=True).stdout.strip().splitlines()
    if r: break
    time.sleep(3)
print(json.dumps(json.loads(r[-1].split(TAG + ' ', 1)[1].replace('\x1b[0m', '')), ensure_ascii=False) if r else 'brak wyniku')
if M != 'sv': go('/aurora-one-dash/wygaszacz', 3)

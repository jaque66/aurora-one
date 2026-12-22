#!/usr/bin/env python3
"""Pokrycie CSS karty na tablecie testowym (lokalne narzedzie, etap 1 planu 2.0).
Przechodzi ekran, wszystkie widoki i okna w trybie ciemnym i jasnym, na tablecie i telefonie; zlicza reguly, ktore choc raz do czegos pasowaly.
Uzycie: python3 tools/csscov.py [dashboard]   -> docs/v2/CSS-COVERAGE.md. Tylko odczyt."""
import json
import os
import subprocess
import time

TAB10 = '/homeassistant/jarvis_generator/tools/tab10'
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), 'docs', 'v2', 'CSS-COVERAGE.md')


def one(dash, dev, light, motif):
    w, h = (390, 844) if dev == 'phone' else (1280, 800)
    src = open(os.path.join(HERE, 'csscov_page.js'), encoding='utf-8').read().strip()
    tag = 'AOCSS%d' % int(time.time())
    pre = ("c._pStoDark=()=>false;" if light else "c._pStoDark=()=>true;") + ("c._aMotif=()=>'%s';" % motif if motif else '') + "c._pg.bento=null;c._pRender();"
    js = ("const fd=(r,t)=>{const x=r.querySelector(t);if(x)return x;for(const e of r.querySelectorAll('*')){if(e.shadowRoot){const y=fd(e.shadowRoot,t);if(y)return y;}}return null;};"
          "setTimeout(()=>{const c=fd(W.document,'aurora-one-card');const hh=W.top.document.querySelector('home-assistant').hass;%s(%s)(W,c,(o)=>hh.callService('system_log','write',{message:'%s '+JSON.stringify(o),level:'warning'}));},9000)" % (pre, src, tag))
    subprocess.run(['python3', 'emujs.py', str(w), str(h), '/%s/home?device=%s' % (dash, dev), js, '/tmp/claude-0/x.jpg', '120'], cwd=TAB10, capture_output=True)
    time.sleep(3)
    out = subprocess.run('ha core logs 2>&1 | grep "%s"' % tag, shell=True, capture_output=True, text=True).stdout.strip().splitlines()
    return json.loads(out[-1].split(tag + ' ', 1)[1].replace('\x1b[0m', '')) if out else None


def main(dash='aurora-one-dash'):
    used, total, runs = set(), 0, []
    for dev in ('tablet', 'phone'):
        for light in (False, True):
            for motif in ('', 'material') if light else ('', 'pulse', 'winter'):
                r = one(dash, dev, light, motif)
                if not r:
                    runs.append('%s %s %s: brak wyniku' % (dev, 'jasny' if light else 'ciemny', motif or 'studio'))
                    continue
                total = r['total']
                n0 = len(used)
                used |= set(r['used'])
                runs.append('%s %s %s: %d pasujących (nowych %d)' % (dev, 'jasny' if light else 'ciemny', motif or 'studio', len(r['used']), len(used) - n0))
    subprocess.run(['python3', 'shot.py', '--reload', '--url', '/aurora-one-dash/wygaszacz', '--out', '/tmp/claude-0/x.jpg', '--wait', '1'], cwd=TAB10, capture_output=True)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(sorted(used), open(os.path.join(os.path.dirname(OUT), 'css-used.json'), 'w'))
    txt = '# Pokrycie CSS karty\n\nWygenerowane przez `tools/csscov.py` (tablet testowy, tylko odczyt).\n\nReguł z selektorem: %d, użytych choć raz: %d (%.0f%%).\n\n## Przebiegi\n\n%s\n' % (total, len(used), 100.0 * len(used) / max(1, total), '\n'.join('- ' + x for x in runs))
    open(OUT, 'w', encoding='utf-8').write(txt)
    print(txt)


if __name__ == '__main__':
    main()

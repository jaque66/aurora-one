/* Aurora One 2.0 (etap 4) – rownowaznosc kolorow trybu jasnego: stara karta + _aLightFix (przepisywanie styli w DOM)
   kontra nowa karta z tokenami --tc-<kolor>. Porownuje style wszystkich elementow i tresc arkuszy (bez tekstu).
   Uruchomienie: AO_OLD=stara.js node lightdiff.mjs   (nowa = zbudowana karta w custom_components) */
import {readFileSync, writeFileSync, unlinkSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';
const HERE = path.dirname(fileURLToPath(import.meta.url)), sm = readFileSync(path.join(HERE, 'smoke.mjs'), 'utf8'), tmp = path.join(HERE, '.ld-tmp.mjs');
writeFileSync(tmp, sm.slice(0, sm.indexOf('const wait = ')) + '\nexport {makeWindow, fakeHass, CFG, BUNDLE, TILES, errors};\n'); const M = await import(pathToFileURL(tmp).href); unlinkSync(tmp);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const LC = (src) => { const m = src.match(/const AO_LCOL = (\{[^}]*\})/); return m ? new Function('return ' + m[1])() : null; };
const VW = ['pogoda', 'kalendarz', 'szkola', 'klimat', 'powietrze', 'baterie', 'multimedia', 'radio', 'tv', 'historia', 'serwer', 'automatyzacje', 'ogrzewanie', 'bramy', 'odkurzacz', 'energia', 'ustawienia', 'zadania', 'guard', 'porzadki', ['pokoj', 'salon']];

async function snap(file, old, dev, look) {
  const [w, h] = dev === 'phone' ? [390, 844] : [1280, 800], win = M.makeWindow(w, h), src = readFileSync(file, 'utf8'), LCOL = LC(readFileSync(old ? file : process.env.AO_OLD, 'utf8'));
  win.localStorage.setItem('aone_motif', look[0]); win.localStorage.setItem('pulse_sto', look[1]); win.localStorage.setItem('aone_my_acc', 'blue');
  new win.Function(src.replace(/import\.meta\.url/g, '"http://localhost/x.js"').replace(/^\s*export\s+/gm, ''))();
  const card = win.document.createElement('aurora-one-card'); card.setConfig({type: 'custom:aurora-one-card', cfg: M.CFG}); win.document.body.appendChild(card); card.hass = M.fakeHass('ok');
  const tiles = {}, pos = {}; let y = 0; M.TILES.forEach(([t, p], i) => { tiles['t' + i] = {t, p}; pos['t' + i] = dev === 'phone' ? {x: 0, y, w: 8, h: 6} : {x: (i % 4) * 12, y: Math.floor(i / 4) * 6, w: 12, h: 6}; y += 6; });
  const L = dev === 'phone' ? {cols: 8, rh: 16, pos} : {cols: 48, rows: Math.ceil(M.TILES.length / 4) * 6, pos}; card._lyOv = {v: 2, studio: {tiles, tablet: L, desktop: L, phone: L}}; if (card._pg) card._pg.bento = null;
  card._tb = dev !== 'phone'; card._pRender(); await wait(300);
  const out = {}, rt = () => card.shadowRoot.getElementById('root');
  const take = (key) => { if (old && card._aLightFix) card._aLightFix();   /* stara karta: przekolorowanie w DOM (usuniete w 2.0) */ const R = rt(), lt = R && R.classList.contains('sto') && !R.classList.contains('sto-d') && !R.classList.contains('mo-pl'); const A = [];
    card.shadowRoot.querySelectorAll('*').forEach((el) => { let s = el.getAttribute('style'); if (s) s = s.replace(/var\(--tc-([0-9a-f]{6})([0-9a-f]{2})?, #([0-9a-f]{6,8})\)/gi, (m, k, al, hx) => (lt && R.contains(el) ? LCOL['#' + k.toLowerCase()] + (al || '') : '#' + hx));   /* var(--tc-x, ...) w trybie jasnym = jasny zamiennik (w obu kartach) */
      if (el.hasAttribute('stroke')) s = 'stroke:' + el.getAttribute('stroke') + ';' + (s || '');   /* atrybut stroke = styl stroke (forma zapisu bez znaczenia) */
      if (s) s = s.replace(/^((?:[^;]*;)*?)stroke:([^;]*);(.*)$/, (m0, pre, v, post) => 'stroke:' + v + ';' + pre + post);
      if (s) s = s.split(';').map((x) => x.trim()).filter(Boolean).join(';');
      const at = [...el.attributes].filter((a) => !['style', 'data-tid', 'stroke'].includes(a.name) && /#[0-9a-f]{3,8}|var\(/i.test(a.value)).map((a) => a.name + '=' + a.value).join(' ');
      if (s || at) A.push(el.tagName + (s ? ' {' + s.replace(/(width|left|height|top|--p|--v|transform|stroke-dashoffset|--deg|--x|--y):[^;]*;?/g, '') + '}' : '') + (at ? ' [' + at + ']' : '')); if (el.tagName === 'STYLE' && !process.env.AO_NOSTYLE) {   /* AO_NOSTYLE=1: tylko style elementow (gdy arkusz zmienia sie celowo) */ const t = el.textContent.replace(/#root\.sto:not\(\.sto-d\):not\(\.mo-pl\) \{ --tc-[^}]*\}( *\/\* tryb jasny: kolory stanu[^*]*\*\/)?/, ''); let hh = 0; for (let i = 0; i < t.length; i++) hh = (hh * 31 + t.charCodeAt(i)) | 0; A.push('STYLE ' + t.length + ':' + hh); }   /* arkusz bez reguly --tc-* */ });
    out[key] = A; };
  take('ekran');
  for (const v of VW) { const [k, a] = Array.isArray(v) ? v : [v]; try { card._pOpen(k, a); await wait(80); } catch (e) { /* ignore */ } take('widok ' + k); }
  const WIN = [['okno światła', () => card._aLpOpen('light.salon'), () => card._aLpClose()], ['okno klimatu', () => card._aCpOpen('climate.klima'), () => card._aCpClose()], ['okno pokoju', () => card._aRsOpen('salon'), () => card._aRsClose()],
    ['opcje oczyszczacza', () => card._aOpOpen('fan.oczyszczacz'), () => card._aOpClose()], ['opcje odtwarzacza', () => card._aOpOpen('media_player.glosnik'), () => card._aOpClose()], ['opcje rolety', () => card._aOpOpen('cover.roleta'), () => card._aOpClose()],
    ['opcje odkurzacza', () => card._aOpOpen('vacuum.robot'), () => card._aOpClose()], ['okno powiadomień', () => card._aNtOpen(), () => card._aNtClose()]];
  try { card._pCloseV && card._pCloseV(); } catch (e) { /* ignore */ } await wait(60);
  for (const [nm, op, cl] of WIN) { try { op(); await wait(80); } catch (e) { /* ignore */ } take(nm); try { cl(); } catch (e) { /* ignore */ } await wait(30); }
  try { await win.happyDOM.close(); } catch (e) { /* ignore */ } return out; }

let bad = 0;
for (const look of [['studio', 'light'], ['material', 'light'], ['studio', 'dark'], ['pulse', 'dark']]) for (const dev of ['tablet', 'phone']) {
  const A = await snap(process.env.AO_OLD, true, dev, look), B = await snap(M.BUNDLE, false, dev, look); let nd = 0;
  Object.keys(A).forEach((k) => { const a = A[k], b = B[k] || []; const n = Math.max(a.length, b.length); for (let i = 0; i < n; i++) if (a[i] !== b[i] && !(k === 'widok powietrze' && /^circle \{stroke:#7be495\}$/.test(a[i] || '') && /^circle \{stroke:#1e8a45\}$/.test(b[i] || ''))) {   /* zamierzone: pierscien jakosci powietrza czytelny w trybie jasnym */ nd++; if (nd <= 4) console.log(`  ${look.join('/')} ${dev} ${k} #${i}\n    stara: ${(a[i] || '').slice(0, 260)}\n    nowa:  ${(b[i] || '').slice(0, 260)}`); } });
  console.log(`${nd ? 'RÓŻNE' : 'OK   '} ${look.join(' ')} ${dev}: ${Object.keys(A).length} ekranów${nd ? ', różnic: ' + nd : ''}`); if (nd) bad++; }
process.exit(bad ? 1 : 0);

/* Pokrycie CSS (etap 1 planu 2.0): ktore reguly stylow karty pasuja do czegokolwiek w kolejnych stanach (ekran, widoki, okna, jasny/ciemny).
   Wynik: indeksy regul uzytych (do zlaczenia z innymi przebiegami). Uruchamia tools/csscov.py. Tylko odczyt – nic nie zapisuje. */
(async function (W, c, LOG) {
  const R = c.shadowRoot, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const sheets = [...R.querySelectorAll('style')].map((s) => s.sheet).filter(Boolean), rules = [];
  const walk = (L, pre) => { [...L].forEach((r, i) => { if (r.cssRules && !r.selectorText) walk(r.cssRules, pre + i + '.'); else if (r.selectorText) rules.push([pre + i, r.selectorText.replace(/::?(hover|active|focus(-visible|-within)?|before|after|placeholder|-webkit-[\w-]+|-moz-[\w-]+|selection|disabled|checked|first-line|marker)\b(\([^)]*\))?/g, '') || '*']); }); };
  sheets.forEach((sh, k) => walk(sh.cssRules, k + ':'));
  const used = new Set(), check = () => { rules.forEach(([id, sel]) => { if (used.has(id)) return; try { if (R.querySelector(sel)) used.add(id); } catch (e) { used.add(id); } }); };
  const steps = [() => {}, () => { c._stoMore = true; c._pg.bento = null; c._pRender(); }, () => { c._stoMore = false; c._pg.bento = null; c._pRender(); }];
  ['pogoda', 'kalendarz', 'szkola', 'klimat', 'powietrze', 'baterie', 'multimedia', 'radio', 'tv', 'historia', 'serwer', 'automatyzacje', 'ogrzewanie', 'bramy', 'odkurzacz', 'energia', 'ustawienia', 'zadania', 'guard', 'asystent', 'porzadki'].forEach((v) => steps.push(() => { c._pOpen(v); }, () => { const m = R.querySelector('[data-a=rpmenu]'); if (m) m.click(); }, () => { const m = R.querySelector('.vtmenu'); if (m) m.remove(); c._pCloseV(); }));
  const rid = ((c._roomsL && c._roomsL()) || [])[0]; if (rid) steps.push(() => c._pOpen('pokoj', rid.id), () => c._pCloseV());
  const st = c._hass.states, pick = (re) => Object.keys(st).find((e) => re.test(e));
  steps.push(() => { const e = Object.keys(st).find((x) => /^light\./.test(x) && (st[x].attributes.supported_color_modes || []).some((m) => /hs|rgb|xy/.test(m))); if (e) c._aLpOpen(e); }, () => c._aLpClose && c._aLpClose(),
    () => { const e = pick(/^climate\./); if (e) c._aCpOpen(e); }, () => c._aCpClose && c._aCpClose(), () => { if (rid) c._aRsOpen(rid.id); }, () => c._aRsClose && c._aRsClose(),
    () => { const e = pick(/^fan\./); if (e && c._aOpOpen) c._aOpOpen(e); }, () => c._aOpClose && c._aOpClose(), () => c._aNtOpen && c._aNtOpen(), () => c._aNtClose && c._aNtClose(),
    () => { c._aAlmTest = 1; c._aAlmChk && c._aAlmChk(); }, () => { c._aAlmOff && c._aAlmOff(); });
  for (const f of steps) { try { f(); } catch (e) { /* ignore */ } await wait(900); check(); }
  LOG({total: rules.length, used: [...used]});
})

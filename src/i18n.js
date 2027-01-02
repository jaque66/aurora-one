/* ==== Aurora One: jezyk interfejsu (polski / angielski) ====
   Jezyk: localStorage 'aone_lang' ('pl' | 'en'; puste = z profilu HA: polski -> polski, kazdy inny -> angielski).
   Interfejs jest pisany po polsku; w trybie angielskim kazdy tekst trafiajacy na ekran (karta, widoki, edytor, kreator, panel)
   przechodzi przez slownik AO_EN: dokladne napisy, wzorce z '#' (liczby, nazwy) i slowa (dni, miesiace). */
const AO_EN = {};
let AO_LNG = 'pl';
const AO_TRC = new Map(), AO_MISS = new Set(), AO_ATTR = ['placeholder', 'title', 'aria-label', 'alt'];
let AO_RX = null;
const AO_WORDS = {
  poniedziałek: 'Monday', wtorek: 'Tuesday', środa: 'Wednesday', czwartek: 'Thursday', piątek: 'Friday', sobota: 'Saturday', niedziela: 'Sunday',
  Poniedziałek: 'Monday', Wtorek: 'Tuesday', Środa: 'Wednesday', Czwartek: 'Thursday', Piątek: 'Friday', Sobota: 'Saturday', Niedziela: 'Sunday',
  poniedziałku: 'Monday', wtorku: 'Tuesday', środy: 'Wednesday', czwartku: 'Thursday', piątku: 'Friday', soboty: 'Saturday', niedzieli: 'Sunday',
  Pn: 'Mon', Cz: 'Thu', So: 'Sat', Pon: 'Mon', Wt: 'Tue', Śr: 'Wed', Czw: 'Thu', Pt: 'Fri', Sob: 'Sat', Nd: 'Sun', Niedz: 'Sun', pon: 'Mon', wt: 'Tue', śr: 'Wed', czw: 'Thu', pt: 'Fri', sob: 'Sat', nd: 'Sun', ndz: 'Sun',
  styczeń: 'January', luty: 'February', marzec: 'March', kwiecień: 'April', maj: 'May', czerwiec: 'June', lipiec: 'July', sierpień: 'August', wrzesień: 'September', październik: 'October', listopad: 'November', grudzień: 'December',
  Styczeń: 'January', Luty: 'February', Marzec: 'March', Kwiecień: 'April', Maj: 'May', Czerwiec: 'June', Lipiec: 'July', Sierpień: 'August', Wrzesień: 'September', Październik: 'October', Listopad: 'November', Grudzień: 'December',
  stycznia: 'January', lutego: 'February', marca: 'March', kwietnia: 'April', maja: 'May', czerwca: 'June', lipca: 'July', sierpnia: 'August', września: 'September', października: 'October', listopada: 'November', grudnia: 'December',
  Stycznia: 'January', Lutego: 'February', Marca: 'March', Kwietnia: 'April', Maja: 'May', Czerwca: 'June', Lipca: 'July', Sierpnia: 'August', Września: 'September', Października: 'October', Listopada: 'November', Grudnia: 'December',
  sty: 'Jan', lut: 'Feb', mar: 'Mar', kwi: 'Apr', cze: 'Jun', lip: 'Jul', sie: 'Aug', wrz: 'Sep', paź: 'Oct', lis: 'Nov', gru: 'Dec', STY: 'JAN', LUT: 'FEB', MAR: 'MAR', KWI: 'APR', MAJ: 'MAY', CZE: 'JUN', LIP: 'JUL', SIE: 'AUG', WRZ: 'SEP', PAŹ: 'OCT', LIS: 'NOV', GRU: 'DEC',
  dziś: 'today', Dziś: 'Today', jutro: 'tomorrow', Jutro: 'Tomorrow', wczoraj: 'yesterday', Wczoraj: 'Yesterday', teraz: 'now', Teraz: 'Now', za: 'in', godz: 'h', min: 'min', dni: 'days', dzień: 'day', tydzień: 'week', temu: 'ago'
};
const aoLangSet = (hass) => {
  let o = ''; try { o = localStorage.getItem('aone_lang') || ''; } catch (e) { o = ''; }
  const h = (hass && (hass.language || (hass.locale && hass.locale.language) || (hass.selectedLanguage))) || 'pl', v = o === 'pl' || o === 'en' ? o : (String(h).toLowerCase().indexOf('pl') === 0 ? 'pl' : 'en');
  if (v !== AO_LNG) { AO_LNG = v; AO_TRC.clear(); try { document.documentElement.setAttribute('data-ao-lang', v); } catch (e) { /* ignore */ } }
  return v;
};
const aoWords = (s) => s.replace(/[A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ]+/g, (w) => (AO_WORDS[w] !== undefined ? AO_WORDS[w] : w));
const AO_PLRX = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]|\b(i|w|z|na|do|nie|jest|brak|Brak|oraz|lub|dla|przez|pokój|teraz|dziś|jutro)\b/;
function aoTr(t) {   /* tlumaczenie jednego napisu (z zachowaniem odstepow na brzegach) */
  if (AO_LNG !== 'en' || !t) return t;
  const c = AO_TRC.get(t); if (c !== undefined) return c;
  const core = t.trim(); let r = core;
  if (core && /[A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(core) && !/[{};]\s*$|^[.#:@][\w-]+[^{]*\{/.test(core)) {   /* tekst stylow (CSS) pomijany */
    if (AO_EN[core] !== undefined) r = AO_EN[core];
    else {
      if (!AO_RX) AO_RX = Object.keys(AO_EN).filter((k) => k.indexOf('#') >= 0 && k.replace(/[#\s]/g, '').length > 1).map((k) => [new RegExp('^' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/#/g, '(.+?)') + '$'), AO_EN[k]]).sort((a, b) => b[0].source.length - a[0].source.length);
      let hit = false;
      for (const [rx, en] of AO_RX) { const m = core.match(rx); if (!m) continue; if (m.slice(1).some((g) => g && AO_EN[g.trim()] === undefined && g.trim().split(/\s+/).length >= 3 && /\b(i|w|z|na|do|nie|się|oraz|lub|dla|przez|jest|encje|wykryto|pokoi|z)\b|[ąćęńóśźż][a-z]/.test(g))) continue;   /* wstawka nie moze byc polskim zdaniem */ let i = 1; r = en.replace(/#/g, () => { const g = m[i++]; if (g === undefined) return ''; const gt = g.trim(); return AO_EN[gt] !== undefined ? AO_EN[gt] : aoWords(g); }); hit = true; break; }
      if (!hit && /\s[·•|–]\s|\s•$/.test(core)) { const parts = core.split(/(\s[·•|–]\s|\s•$)/), tr = parts.map((x, i) => (i % 2 ? x : (AO_EN[x.trim()] !== undefined ? AO_EN[x.trim()] : aoTr(x)))), j = tr.join(''); if (j !== core && !/[ąćęłńóśźż]/.test(j)) { r = j; hit = true; } }   /* napisy skladane z czesci 'a · b' */
      if (!hit) { const w = aoWords(core); if (w !== core && !AO_PLRX.test(w) && !/[ąćęłńóśźż]/.test(w)) r = w; else if (AO_PLRX.test(core) && !AO_ENV().has(core)) AO_MISS.add(core); }   /* slowa (daty) tylko gdy caly napis da sie przetlumaczyc */
    }
  }
  const out = r === core ? t : t.slice(0, t.length - t.trimStart().length) + r + t.slice(t.trimEnd().length);
  if (AO_TRC.size > 6000) AO_TRC.clear(); AO_TRC.set(t, out); return out;
}
const aoT = (s) => aoTr(s);   /* do napisow skladanych w JS (np. komunikaty) */
function aoTrDom(root) {   /* tlumaczenie poddrzewa (tekst + atrybuty) */
  if (AO_LNG !== 'en' || !root) return;
  if (root.nodeType === 3) { const v = root.nodeValue, t = aoTr(v); if (t !== v) root.nodeValue = t; return; }
  const tw = document.createTreeWalker(root, 5, {acceptNode: (n) => (n.nodeType === 1 && (n.tagName === 'STYLE' || n.tagName === 'SCRIPT' || n.hasAttribute('data-notr')) ? 2 : 1)});
  const one = (n) => { if (n.nodeType === 3) { const v = n.nodeValue; if (v && v.trim()) { const t = aoTr(v); if (t !== v) n.nodeValue = t; } return; } if (n.nodeType !== 1) return; for (const a of AO_ATTR) { const v = n.getAttribute && n.getAttribute(a); if (v) { const t = aoTr(v); if (t !== v) n.setAttribute(a, t); } } if (n.shadowRoot && n.shadowRoot.__aoObs) aoTrDom(n.shadowRoot); };
  if (root.nodeType === 1) one(root); let n; while ((n = tw.nextNode())) one(n);
}
function aoObs(sr) {   /* obserwator: wszystko, co trafia do tego drzewa, jest tlumaczone przed narysowaniem */
  if (!sr || sr.__aoObs) return; sr.__aoObs = 1;
  const mo = new MutationObserver((ms) => { if (AO_LNG !== 'en') return; for (const m of ms) { if (m.type === 'childList') m.addedNodes.forEach((n) => { if (n.nodeType === 3 || n.nodeType === 1) aoTrDom(n); }); else if (m.type === 'characterData') { const v = m.target.nodeValue, t = aoTr(v); if (t !== v) m.target.nodeValue = t; } else if (m.type === 'attributes') { const el = m.target, v = el.getAttribute(m.attributeName); if (v) { const t = aoTr(v); if (t !== v) el.setAttribute(m.attributeName, t); } } } });
  mo.observe(sr, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AO_ATTR}); aoTrDom(sr);
}
let AO_ENV0 = null; const AO_ENV = () => AO_ENV0 || (AO_ENV0 = new Set(Object.values(AO_EN)));
window.__aoMiss = AO_MISS;
/* zakres barwy bieli lampy [K]; zakres niemozliwy (np. 1000-40000 K, tak przedstawiaja sie niektore zarowki Zigbee, a potem odrzucaja takie wartosci) -> typowy 2000-6500 */
function aoKr(a) { const mn = +(a || {}).min_color_temp_kelvin || 2000, mx = +(a || {}).max_color_temp_kelvin || 6500; return mn < 1200 || mx > 12000 || mn >= mx ? [2000, 6500] : [mn, mx]; }

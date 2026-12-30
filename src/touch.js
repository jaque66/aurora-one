/* ===== Aurora One 2.4: ochrona przed przypadkowym sterowaniem podczas przewijania (tylko dotyk) =====
   1. Suwak (input range) zmienia wartosc dopiero po wyraznym ruchu w bok albo po krotkim dotknieciu; przewijanie zaczete na suwaku
      przywraca poprzednia wartosc i niczego nie wysyla.
   2. Dotkniecie, ktore zatrzymuje rozpedzona liste, nie naciska tego, co jest pod palcem. */
Object.assign(AuroraOneCard.prototype, {
  _aTcLis(r) {   /* wolane raz, przed innymi sluchaczami karty */
    r.addEventListener('scroll', (e) => { this._tcSc = {t: Date.now(), el: e.target}; }, {passive: true, capture: true});
    r.addEventListener('pointerdown', (e) => { this._tcR = null; this._tcStop = 0; if (e.pointerType !== 'touch') return; const t = e.target, s = this._tcSc;
      if (s && Date.now() - s.t < 160 && s.el && s.el.contains && s.el.contains(t)) this._tcStop = Date.now();   /* lista jeszcze sie przewijala */
      if (t && t.type === 'range') this._tcR = {el: t, v: t.value, x: e.clientX, y: e.clientY, m: this._tcStop ? 'no' : ''}; }, true);
    r.addEventListener('pointermove', (e) => { const g = this._tcR; if (!g || g.m) return; const dx = Math.abs(e.clientX - g.x), dy = Math.abs(e.clientY - g.y); if (dx > 10 && dx > dy * 1.5) g.m = 'ok'; else if (dy > 10) g.m = 'no'; }, true);
    r.addEventListener('pointerup', () => { const g = this._tcR; if (g && !g.m) g.m = 'ok'; if (g) g.end = Date.now(); }, true);
    r.addEventListener('pointercancel', () => { const g = this._tcR; this._lDrag = 0; if (g) { if (!g.m) g.m = 'no'; g.end = Date.now(); if (g.m === 'no' && g.el.value !== g.v) g.el.value = g.v; } }, true);
    ['input', 'change'].forEach((n) => r.addEventListener(n, (e) => { const g = this._tcR; if (!g || e.target !== g.el || g.m === 'ok') return; if (g.end && Date.now() - g.end > 800) { this._tcR = null; return; } e.stopImmediatePropagation(); if (g.m === 'no') g.el.value = g.v; }, true));
    r.addEventListener('click', (e) => { const s = this._tcStop; this._tcStop = 0; if (!s || Date.now() - s > 700) return; e.stopImmediatePropagation(); e.preventDefault(); }, true); },
});

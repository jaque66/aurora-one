/* Aurora One 2.2 - Aurora Guard: limit czasu i harmonogram tygodnia dla aplikacji.
   Pozycja listy todo.guard_<id>: "pakiet|Nazwa|minuty" (codziennie tyle samo) albo "pakiet|Nazwa|minuty|pn,wt,sr,cz,pt,so,nd"
   (minuty na dzien, 0 = niedostepna, - = bez limitu). */
const AO_GW_D = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
Object.assign(AuroraOneCard.prototype, {
  _gwP(s) {   /* rozbior pozycji: {p, n, m, w, l, off}; l = limit na dzis (null = bez limitu), off = dzis niedostepna */
    const q = String(s).split('|'), w = (q[3] || '').split(',').map((x) => x.trim()), W = w.length === 7 && w.every((x) => /^(-|\d+)$/.test(x)) ? w : null, m = parseInt(q[2], 10) || 0, t = W ? W[(new Date().getDay() + 6) % 7] : null;
    return {p: q[0].trim(), n: q[1] || '', m, w: W, l: W ? (t === '-' ? null : +t) : m, off: t !== null && t !== '-' && +t === 0}; },
  _gwF(m) { return m >= 60 ? Math.floor(m / 60) + ' godz.' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min'; },
  _gwT(v) { return v === '-' || v === null ? 'bez limitu' : +v === 0 ? 'niedostępna' : this._gwF(+v); },
  _gwS(o, w) {   /* zapis pozycji; trzecie pole zostaje dla starszych wersji aplikacji na telefonie */
    const nums = w ? w.filter((x) => x !== '-').map(Number).filter((x) => x > 0) : []; return o.p + '|' + o.n + '|' + (w ? (nums.length ? Math.max.apply(null, nums) : 60) + '|' + w.join(',') : Math.max(5, o.m || 60)); },
  _gwRow(i, id, nm, man) {
    const o = this._gwP(i.summary), u = esc(i.uid || i.summary), open = this._gwO === id + ':' + o.p, d = `data-g="${esc(id)}" data-u="${u}" data-s="${esc(i.summary)}"`, td = (new Date().getDay() + 6) % 7;
    const opt = (v) => { const L = ['0', '15', '30', '45', '60', '90', '120', '180', '240', '-']; if (L.indexOf(v) < 0) L.splice(L.findIndex((x) => x === '-' || +x > +v), 0, v); return L.map((x) => `<option value="${x}"${x === v ? ' selected' : ''}>${x === '-' ? 'Bez limitu' : x === '0' ? 'Niedostępna' : this._gwF(+x)}</option>`).join(''); };
    const W = o.w || Array(7).fill(String(o.m || 60));
    return `<div class="td"><span class="tt">${esc(o.n || nm(o.p))}<small style="display:block;opacity:.65">${o.w ? `<span>dziś</span>: <span>${this._gwT(o.l)}</span>` : `${this._gwF(o.m)} <span>dziennie</span>`}</small>${man ? '<small style="display:block;color:var(--tc-ffb340, #ffb340)">jest też na liście „aplikacje do blokowania” – ręczna blokada ma pierwszeństwo</small>' : ''}</span>`
      + (o.w ? '' : `<button class="tc" data-a="glimm" ${d} data-d="-15" aria-label="Mniej"><ha-icon icon="mdi:minus"></ha-icon></button><button class="tc" data-a="glimm" ${d} data-d="15" aria-label="Więcej"><ha-icon icon="mdi:plus"></ha-icon></button>`)
      + `<button class="tc${o.w ? ' on' : ''}" data-a="gwopen" data-g="${esc(id)}" data-p="${esc(o.p)}" aria-label="Harmonogram tygodnia" aria-expanded="${open}"><ha-icon icon="mdi:calendar-week"></ha-icon></button><button class="tx" data-a="glimx" data-g="${esc(id)}" data-u="${u}" aria-label="Usuń"><ha-icon icon="mdi:trash-can-outline"></ha-icon></button></div>`
      + (open ? `<div class="gww" ${d}>${AO_GW_D.map((x, k) => `<label class="gwd${k === td ? ' now' : ''}"><span>${x}</span><select data-gwd="${k}">${opt(W[k])}</select></label>`).join('')}<div class="chq"><button type="button" data-a="gwcopy" data-v="5">Poniedziałek na dni robocze</button><button type="button" data-a="gwcopy" data-v="7">Poniedziałek na cały tydzień</button>${o.w ? '<button type="button" data-a="gwcopy" data-v="0">Usuń harmonogram</button>' : ''}</div></div>` : ''); },
  _gwPut(el, w) {   /* zapis tygodnia (null = z powrotem codziennie tyle samo) */
    if (!this._pGdEdit()) { this._pToast('Limity zmieniają tylko wybrane konta'); return; }
    const id = el.dataset.g, C = ((this._pGd || {})[id] || {}).items || [], it = C.find((x) => (x.uid || x.summary) === el.dataset.u); if (!it) return;
    const o = this._gwP(it.summary); if (!w) { const n = (o.w || []).filter((x) => x !== '-' && +x > 0).map(Number); o.m = n.length ? n[0] : o.m; } const s = this._gwS(o, w); if (s === it.summary) return;
    this._call('todo', 'update_item', {entity_id: 'todo.guard_' + id, item: el.dataset.u, rename: s}); it.summary = s; this._pSheet('glim'); this._gwRe(id); },
  _gwRe(id) { clearTimeout(this._gwRT); this._gwRT = setTimeout(() => this._pGdLoad(id, true), 1500); },
  _gwChg(x) { const el = x.closest('.gww'); if (el) this._gwPut(el, [...el.querySelectorAll('[data-gwd]')].map((q) => q.value)); },
  _gwAct(a, b) {
    if (a === 'gwopen') { const k = b.dataset.g + ':' + b.dataset.p; this._gwO = this._gwO === k ? null : k; this._pSheet('glim'); return true; }
    if (a === 'gwcopy') { const el = b.closest('.gww'), n = +b.dataset.v, w = [...el.querySelectorAll('[data-gwd]')].map((q) => q.value); this._gwPut(el, n ? w.map((x, k) => (k < n ? w[0] : x)) : null); return true; }
    return false; }
});

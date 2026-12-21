/* ==== Aurora One: panel w pasku bocznym (integracja) - kreator nowych dashboardow i lista istniejacych ==== */
const AOP_CSS = `:host{display:block;min-height:100vh;background:linear-gradient(160deg,#0a1020,#101a33 55%,#1a0f2e);color:#e6edf5;font:14px/1.45 Inter,Roboto,system-ui,sans-serif}
*{box-sizing:border-box}.top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;height:56px;padding:0 max(12px,env(safe-area-inset-right)) 0 max(4px,env(safe-area-inset-left));background:rgba(10,16,32,.85);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.08)}
.top .t{font-size:18px;font-weight:600;flex:1}.top .ver{font-size:12.5px;font-weight:500;color:#8f9db2;margin-left:6px}.wrap{max-width:900px;margin:0 auto;padding:20px max(16px,env(safe-area-inset-left)) 60px}
h2{font-size:15px;margin:22px 0 10px;color:#a9b6c8;font-weight:600;letter-spacing:.02em}.card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:16px}
.lead{color:#a9b6c8;margin:0 0 6px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:12px}
.db{display:flex;flex-direction:column;gap:10px}.db .h{display:flex;align-items:center;gap:12px;min-width:0}.db .ic{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:rgba(122,168,255,.16);color:#9cc0ff}
.db .n{min-width:0}.db .n b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.db .n small{color:#8f9db2}.row{display:flex;flex-wrap:wrap;gap:6px}
button{font:inherit;color:inherit;display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:11px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);cursor:pointer}button:hover{background:rgba(255,255,255,.1)}
button.p{background:#3b6cf6;border-color:#3b6cf6;color:#fff;font-weight:600}button.d{color:#ff8f9d;border-color:rgba(255,93,115,.35)}button:disabled{opacity:.5;cursor:default}button ha-icon{--mdc-icon-size:18px}
.new{display:flex;align-items:center;justify-content:center;gap:10px;min-height:120px;border:1.5px dashed rgba(122,168,255,.45);background:rgba(122,168,255,.06);color:#9cc0ff;font-weight:600;border-radius:18px}
label.f{display:block;font-size:12.5px;color:#a9b6c8;margin:12px 0 4px}input[type=text]{width:100%;font:inherit;color:inherit;padding:10px 12px;border-radius:11px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.25)}
label.c{display:flex;align-items:center;gap:8px;margin:8px 0}.modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:8px;margin-top:6px}
.modes button{flex-direction:column;align-items:flex-start;text-align:left;padding:12px;gap:4px}.modes button.on{outline:2px solid #7aa8ff;background:rgba(122,168,255,.12)}.modes small{color:#a9b6c8;font-size:12.5px}
.err{color:#ff8f9d;margin-top:10px}.ok{color:#7fe0b8}.sub{color:#8f9db2;font-size:12.5px}select{font:inherit;color:inherit;padding:9px 10px;border-radius:11px;border:1px solid rgba(255,255,255,.14);background:#141c30;width:100%}
.empty{color:#8f9db2;padding:6px 0}.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1d2742;border:1px solid rgba(255,255,255,.14);padding:10px 16px;border-radius:12px;z-index:5}`;

class AuroraOnePanel extends HTMLElement {
  set hass(h) { this._hass = h; aoLangSet(h); if (!this._built) this._init(); if (this._mb) this._mb.hass = h; }
  get hass() { return this._hass; }
  set narrow(v) { this._narrow = v; if (this._mb) this._mb.narrow = v; }
  set panel(p) { this._panel = p; }
  connectedCallback() { if (this._hass && !this._built) this._init(); }
  _init() {
    if (this._built || !this.isConnected || !this._hass) return; this._built = true; this.attachShadow({mode: 'open'}); aoLangSet(this._hass); aoObs(this.shadowRoot);
    this._s = {items: null, other: [], err: '', form: null, del: null, busy: false};
    this.shadowRoot.innerHTML = `<style>${AOP_CSS}</style><div class="top"><span id="mb"></span><span class="t">Aurora One <small class="ver">v${PVER}</small></span></div><div class="wrap" id="w"></div>`;
    try { const mb = document.createElement('ha-menu-button'); mb.hass = this._hass; mb.narrow = this._narrow; this.shadowRoot.getElementById('mb').appendChild(mb); this._mb = mb; } catch (e) { /* ignore */ }
    this.shadowRoot.getElementById('w').addEventListener('click', (e) => this._click(e)); this._draw(); this._load();
  }
  _ic(n) { return `<ha-icon icon="${n && n.indexOf(':') > 0 ? n : 'mdi:' + n}"></ha-icon>`; }
  _toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; this.shadowRoot.appendChild(t); setTimeout(() => t.remove(), 3500); }
  async _load() {
    const s = this._s; try {
      const L = await this._hass.callWS({type: 'lovelace/dashboards/list'}), out = [], other = [];
      await Promise.all(L.map(async (d) => { if (d.mode !== 'storage') return; let c = null; try { c = await this._hass.callWS({type: 'lovelace/config', url_path: d.url_path}); } catch (e) { c = null; }
        const one = c && JSON.stringify(c).indexOf('custom:aurora-one-card') >= 0; const home = one ? ((c.views || []).find((v) => JSON.stringify(v).indexOf('custom:aurora-one-card') >= 0 && v.path !== 'wygaszacz') || {}).path || '' : ''; (one ? out : other).push(Object.assign({}, d, {home})); }));
      out.sort((a, b) => String(a.title).localeCompare(String(b.title), 'pl')); s.items = out; s.other = other.map((d) => d.url_path); s.all = L.map((d) => d.url_path); s.err = '';
    } catch (e) { s.items = []; s.err = 'Nie udało się wczytać listy dashboardów: ' + ((e && e.message) || e); }
    this._draw();
  }
  _slug(t) { let x = String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30); if (!x) x = 'dom'; return x.indexOf('-') >= 0 ? x : 'aurora-' + x; }
  _draw() {
    const s = this._s, w = this.shadowRoot.getElementById('w'), esc2 = (x) => String(x == null ? '' : x).replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
    if (s.form) { const F = s.form, srcs = (s.items || []);
      w.innerHTML = `<h2>Nowy dashboard</h2><div class="card"><label class="f">Nazwa</label><input type="text" id="ft" value="${esc2(F.title)}" placeholder="np. Dom">
        <label class="f">Adres</label><input type="text" id="fu" value="${esc2(F.url)}" placeholder="np. aurora-dom"><div class="sub">Małe litery, cyfry i myślniki; adres musi zawierać myślnik. Dashboard będzie pod /${esc2(F.url || '…')}</div>
        <label class="f">Ikona</label><input type="text" id="fi" value="${esc2(F.icon)}" placeholder="mdi:home-heart">
        <label class="c"><input type="checkbox" id="fs"${F.side ? ' checked' : ''}>Pokaż w pasku bocznym</label><label class="c"><input type="checkbox" id="fa"${F.admin ? ' checked' : ''}>Tylko dla administratorów</label>
        <label class="f">Jak zacząć</label><div class="modes"><button data-m="wiz" class="${F.mode === 'wiz' ? 'on' : ''}">${this._ic('auto-fix')}<b>Kreator</b><small>Wybierasz obszary Home Assistanta, kreator dobiera pokoje, czujniki i urządzenia i układa dashboard.</small></button>
        <button data-m="free" class="${F.mode === 'free' ? 'on' : ''}">${this._ic('gesture-tap-hold')}<b>Tryb swobodny</b><small>Pusta siatka – sam układasz kafelki.</small></button>
        ${srcs.length ? `<button data-m="dup" class="${F.mode === 'dup' ? 'on' : ''}">${this._ic('content-copy')}<b>Kopia</b><small>Kopia istniejącego dashboardu Aurora One (układ i ustawienia).</small></button>` : ''}</div>
        ${F.mode === 'dup' ? `<label class="f">Kopiuj z</label><select id="fsrc">${srcs.map((d) => `<option value="${esc2(d.url_path)}"${F.src === d.url_path ? ' selected' : ''}>${esc2(d.title)} (/${esc2(d.url_path)})</option>`).join('')}</select>` : ''}
        ${s.err ? `<div class="err">${esc2(s.err)}</div>` : ''}<div class="row" style="margin-top:16px"><button data-a="cancel">Anuluj</button><span style="flex:1"></span><button class="p" data-a="create"${s.busy ? ' disabled' : ''}>${this._ic('check')}${s.busy ? 'Tworzę…' : F.mode === 'wiz' ? 'Utwórz i uruchom kreator' : F.mode === 'free' ? 'Utwórz i otwórz edytor' : 'Utwórz kopię'}</button></div></div>`;
      const ft = w.querySelector('#ft'), fu = w.querySelector('#fu');
      ft.oninput = () => { F.title = ft.value; if (!F.urlEd) { F.url = this._slug(ft.value); fu.value = F.url; } }; fu.oninput = () => { F.url = fu.value.trim(); F.urlEd = true; };
      w.querySelector('#fi').oninput = (e) => { F.icon = e.target.value.trim(); }; w.querySelector('#fs').onchange = (e) => { F.side = e.target.checked; }; w.querySelector('#fa').onchange = (e) => { F.admin = e.target.checked; };
      const sr = w.querySelector('#fsrc'); if (sr) { if (!F.src) F.src = sr.value; sr.onchange = () => { F.src = sr.value; }; } return; }
    const L = s.items; w.innerHTML = `<p class="lead">Tu tworzysz dashboardy Aurora One i zarządzasz nimi. Każdy dashboard ma własny układ kafelków; zmieniasz go przyciskiem „Edytuj”.</p>${s.err ? `<div class="err">${esc2(s.err)}</div>` : ''}
      <h2>Twoje dashboardy</h2><div class="grid">${L === null ? '<div class="empty">Wczytuję…</div>' : L.map((d) => `<div class="card db"><div class="h"><span class="ic">${this._ic(d.icon || 'view-dashboard-variant')}</span><span class="n"><b>${esc2(d.title)}</b><small>/${esc2(d.url_path)}${d.show_in_sidebar ? '' : ' · ukryty w pasku'}${d.require_admin ? ' · tylko admin' : ''}</small></span></div>
        ${s.del === d.id ? `<div class="sub">Usunąć dashboard „${esc2(d.title)}”? Tej operacji nie można cofnąć.</div><div class="row"><button class="d" data-a="delok" data-id="${esc2(d.id)}" data-u="${esc2(d.url_path)}">${this._ic('delete')}Usuń</button><button data-a="delno">Nie</button></div>`
        : `<div class="row"><button class="p" data-a="open" data-u="${esc2(d.url_path)}" data-h="${esc2(d.home)}">${this._ic('open-in-new')}Otwórz</button><button data-a="edit" data-u="${esc2(d.url_path)}" data-h="${esc2(d.home)}">${this._ic('pencil')}Edytuj</button><button data-a="dup" data-u="${esc2(d.url_path)}">${this._ic('content-copy')}Kopia</button><button data-a="bak" data-u="${esc2(d.url_path)}">${this._ic('history')}Kopie zapasowe</button><button class="d" data-a="del" data-id="${esc2(d.id)}">${this._ic('delete-outline')}</button></div>`}</div>`).join('')}
        ${(() => { const B = s.bak; if (!B) return ''; const hm = (t) => { const d = new Date(t); return d.toLocaleDateString() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
          return `<div class="card db bak" style="grid-column:1/-1"><div class="h"><span class="ic">${this._ic('history')}</span><span class="n"><b>Kopie zapasowe /${esc2(B.u)}</b><small>Kopia powstaje automatycznie przy każdym zapisie układu (10 ostatnich) i ustawień domu (20 ostatnich).</small></span></div><div class="sub" style="margin:6px 0 4px;font-weight:600">Układ kafelków</div>
            ${B.L === null ? '<div class="empty">Wczytuję…</div>' : B.L.length ? B.L.map((x, i) => `<div class="row" style="justify-content:space-between"><span>${esc2(hm(x.t))}${x.u ? ' · ' + esc2(x.u) : ''}</span>${B.ok === i ? `<span class="row"><button class="d" data-a="bakok" data-i="${i}">${this._ic('backup-restore')}Na pewno przywrócić?</button><button data-a="bakno">Nie</button></span>` : `<button data-a="bakrs" data-i="${i}">${this._ic('backup-restore')}Przywróć</button>`}</div>`).join('') : '<div class="sub">Jeszcze brak kopii – pierwsza powstanie przy następnym zapisie układu w edytorze.</div>'}
            ${B.S === undefined ? '' : `<div class="sub" style="margin:12px 0 4px;font-weight:600">Ustawienia domu (integracja)</div>${B.S === null ? '<div class="sub">Integracja bez nowego API – zrestartuj Home Assistanta po aktualizacji.</div>' : B.S.length ? B.S.map((x, i) => `<div class="row" style="justify-content:space-between"><span>${esc2(hm(x.at * 1000))} · ${esc2({migration: 'z YAML', editor: 'edytor', restore: 'przywrócenie', wizard: 'kreator', options: 'Konfiguruj', api: 'API'}[x.src] || x.src)} · ${x.rooms} pok.</span>${B.okS === i ? `<span class="row"><button class="d" data-a="baksok" data-i="${i}">${this._ic('backup-restore')}Na pewno przywrócić?</button><button data-a="bakno">Nie</button></span>` : `<button data-a="baksrs" data-i="${i}">${this._ic('backup-restore')}Przywróć</button>`}</div>`).join('') : '<div class="sub">Brak kopii ustawień – pojawią się po pierwszej zmianie.</div>'}`}
            <div class="row" style="margin-top:10px"><button data-a="bakexp">${this._ic('download')}Eksportuj do pliku (układ i ustawienia)</button><button data-a="bakimp">${this._ic('upload')}Importuj z pliku</button><button data-a="bakx">${this._ic('close')}Zamknij</button></div><input type="file" id="bakf" accept=".json,application/json" style="display:none"></div>`; })()}
        <button class="new" data-a="new">${this._ic('plus')}Nowy dashboard</button></div>
      <p class="sub" style="margin-top:22px">Karta Aurora One jest ładowana przez integrację – w innych dashboardach możesz ją też dodać ręcznie (karta „Aurora One”).</p>`;
  }
  _go(u) { history.pushState(null, '', u); window.dispatchEvent(new CustomEvent('location-changed', {detail: {replace: false}})); }
  async _click(e) {
    const b = e.target.closest('button'); if (!b) return; const s = this._s, a = b.dataset.a;
    if (b.dataset.m && s.form) { s.form.mode = b.dataset.m; s.err = ''; this._draw(); return; }
    if (a === 'new' || a === 'dup') { const n = (s.items || []).length; s.form = {title: a === 'dup' ? 'Kopia' : n ? 'Dom ' + (n + 1) : 'Dom', url: '', icon: 'mdi:home-heart', side: true, admin: false, mode: a === 'dup' ? 'dup' : 'wiz', src: a === 'dup' ? b.dataset.u : ''}; s.form.url = this._slug(s.form.title); s.err = ''; this._draw(); return; }
    if (a === 'cancel') { s.form = null; s.err = ''; this._draw(); return; }
    if (a === 'open') { this._go('/' + b.dataset.u + (b.dataset.h ? '/' + b.dataset.h : '')); return; }
    if (a === 'edit') { this._go('/' + b.dataset.u + '/' + (b.dataset.h || 'home') + '?aoedit=1'); return; }
    if (a === 'del') { s.del = b.dataset.id; this._draw(); return; }
    if (a === 'delno') { s.del = null; this._draw(); return; }
    if (a === 'delok') { try { await this._hass.callWS({type: 'lovelace/dashboards/delete', dashboard_id: b.dataset.id}); this._toast('Dashboard usunięty'); if (b.dataset.u) this._hass.callWS({type: 'aurora_one/config/delete', dashboard: String(b.dataset.u).toLowerCase()}).catch(() => {});   /* 2.0: ustawienia w integracji (kopie zostaja) */ } catch (er) { this._toast('Nie udało się usunąć: ' + ((er && er.message) || er)); } s.del = null; this._load(); return; }
    if (a === 'bak') { s.bak = {u: b.dataset.u, L: null}; this._draw(); try { const r = await this._hass.callWS({type: 'frontend/get_system_data', key: 'aurora_bak:' + b.dataset.u}); s.bak.L = (r && Array.isArray(r.value)) ? r.value : []; } catch (er) { s.bak.L = []; } this._draw(); this._bakS(); return; }
    if (a === 'bakx') { s.bak = null; this._draw(); return; }
    if (a === 'bakrs') { s.bak.ok = +b.dataset.i; this._draw(); return; }
    if (a === 'bakno') { s.bak.ok = null; s.bak.okS = null; this._draw(); return; }
    if (a === 'baksrs') { s.bak.okS = +b.dataset.i; this._draw(); return; }
    if (a === 'baksok') { const B = s.bak, x = (B.S || [])[+b.dataset.i]; if (!x) return; try { await this._hass.callWS({type: 'aurora_one/config/restore', dashboard: String(B.u).toLowerCase(), at: x.at}); B.okS = null; this._toast('Przywrócono ustawienia domu – otwarte ekrany odświeżą się same'); await this._bakS(); } catch (er) { this._toast('Nie udało się przywrócić: ' + ((er && er.message) || er)); } this._draw(); return; }
    if (a === 'bakok') { const B = s.bak, x = B.L[+b.dataset.i]; if (!x) return; try { const cur = await this._hass.callWS({type: 'frontend/get_system_data', key: 'aurora_layout:' + B.u}); const L = B.L.slice(); if (cur && cur.value) L.unshift({t: Date.now(), u: 'przed przywróceniem', v: cur.value}); await this._hass.callWS({type: 'frontend/set_system_data', key: 'aurora_bak:' + B.u, value: L.slice(0, 10)}); await this._hass.callWS({type: 'frontend/set_system_data', key: 'aurora_layout:' + B.u, value: x.v}); B.L = L.slice(0, 10); B.ok = null; this._toast('Przywrócono układ – odśwież dashboard'); } catch (er) { this._toast('Nie udało się przywrócić: ' + ((er && er.message) || er)); } this._draw(); return; }
    if (a === 'bakexp') { const B = s.bak; try { const cur = await this._hass.callWS({type: 'frontend/get_system_data', key: 'aurora_layout:' + B.u}); let set = null; try { const c = await this._hass.callWS({type: 'aurora_one/config/get', dashboard: String(B.u).toLowerCase()}); if (c) set = {cfg: c.cfg, opts: c.opts}; } catch (e2) { set = null; }   /* 2.0: takze ustawienia domu z integracji */
      const txt = JSON.stringify(Object.assign({aurora_one: 1, dashboard: B.u, t: Date.now(), layout: (cur && cur.value) || null}, set ? {settings: set} : {}), null, 1), bl = new Blob([txt], {type: 'application/json'}), u = URL.createObjectURL(bl), el = document.createElement('a'); el.href = u; el.download = 'aurora-one-' + B.u + '.json'; document.body.appendChild(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); this._toast('Zapisano plik aurora-one-' + B.u + '.json'); } catch (er) { this._toast('Nie udało się wyeksportować'); } return; }
    if (a === 'bakimp') { const f = this.shadowRoot.getElementById('bakf'); if (!f) return; f.onchange = async () => { const fl = f.files && f.files[0]; if (!fl) return; try { const j = JSON.parse(await fl.text()), ly = j && j.layout ? j.layout : (j && j.settings ? null : j), st = j && j.settings && j.settings.cfg && typeof j.settings.cfg === 'object' ? j.settings : null; if (!st && (!ly || !(ly.studio || ly.studioSv))) throw new Error('to nie jest plik Aurora One');
        if (st) { await this._hass.callWS({type: 'aurora_one/config/set', dashboard: String(s.bak.u).toLowerCase(), cfg: st.cfg, opts: st.opts || {}, src: 'restore'}); this._bakS(); if (!ly || !(ly.studio || ly.studioSv)) { this._toast('Zaimportowano ustawienia domu'); this._draw(); return; } }   /* 2.0: ustawienia do integracji (poprzednie trafiaja do kopii) */ const B = s.bak, cur = await this._hass.callWS({type: 'frontend/get_system_data', key: 'aurora_layout:' + B.u}); const L = (B.L || []).slice(); if (cur && cur.value) L.unshift({t: Date.now(), u: 'przed importem', v: cur.value}); await this._hass.callWS({type: 'frontend/set_system_data', key: 'aurora_bak:' + B.u, value: L.slice(0, 10)}); await this._hass.callWS({type: 'frontend/set_system_data', key: 'aurora_layout:' + B.u, value: ly}); B.L = L.slice(0, 10); this._toast('Zaimportowano układ – odśwież dashboard'); this._draw(); } catch (er) { this._toast('Nie udało się zaimportować: ' + ((er && er.message) || er)); } f.value = ''; }; f.click(); return; }
    if (a === 'create') this._create();
  }
  async _bakS() {   /* 2.0: kopie ustawien domu z integracji (null = integracja bez API) */
    const B = this._s && this._s.bak; if (!B) return; try { B.S = await this._hass.callWS({type: 'aurora_one/config/backups', dashboard: String(B.u).toLowerCase()}); } catch (e) { B.S = null; } if (this._s.bak === B) this._draw(); }
  async _create() {
    const s = this._s, F = s.form, H = this._hass; if (!F || s.busy) return; F.url = String(F.url || '').trim().toLowerCase();
    if (!F.title.trim()) { s.err = 'Podaj nazwę dashboardu.'; this._draw(); return; }
    if (!/^[a-z0-9-]+$/.test(F.url) || F.url.indexOf('-') < 0) { s.err = 'Adres może zawierać tylko małe litery, cyfry i myślniki i musi mieć co najmniej jeden myślnik (np. aurora-dom).'; this._draw(); return; }
    if ((s.all || []).indexOf(F.url) >= 0) { s.err = 'Dashboard o adresie /' + F.url + ' już istnieje.'; this._draw(); return; }
    s.busy = true; s.err = ''; this._draw();
    try {
      await H.callWS({type: 'lovelace/dashboards/create', url_path: F.url, title: F.title.trim(), icon: F.icon || 'mdi:home-heart', show_in_sidebar: !!F.side, require_admin: !!F.admin, mode: 'storage'});
      if (F.mode === 'dup') {
        const c = await H.callWS({type: 'lovelace/config', url_path: F.src}); await H.callWS({type: 'lovelace/config/save', url_path: F.url, config: c});
        try { const ly = await H.callWS({type: 'frontend/get_system_data', key: 'aurora_layout:' + F.src}); if (ly && ly.value) await H.callWS({type: 'frontend/set_system_data', key: 'aurora_layout:' + F.url, value: ly.value}); } catch (e) { /* bez ukladu */ }
        try { const ic = await H.callWS({type: 'aurora_one/config/get', dashboard: F.src.toLowerCase()}); if (ic && ic.cfg) await H.callWS({type: 'aurora_one/config/set', dashboard: F.url.toLowerCase(), cfg: ic.cfg, opts: ic.opts || {}, src: 'wizard'}); } catch (e) { /* starsza integracja - ustawienia sa w YAML */ }   /* 2.0: ustawienia z integracji */
        s.busy = false; s.form = null; this._toast('Kopia gotowa'); this._go('/' + F.url); return; }
      await H.callWS({type: 'lovelace/config/save', url_path: F.url, config: {views: [{title: 'Dom', path: 'home', icon: 'mdi:home-heart', type: 'panel', cards: [{type: 'custom:aurora-one-card'}]}]}});
      const c = document.createElement('aurora-one-card'); c.setConfig({type: 'custom:aurora-one-card'}); c._hass = H; c._awTgt = F.url; c._pToast = (m) => this._toast(m); c._awOnClose = () => { this._load(); };
      s.busy = false; s.form = null; this._draw(); this._load();
      if (F.mode === 'free') await c._awFree(); else c._awOpen();
    } catch (e) { s.busy = false; s.err = 'Nie udało się utworzyć dashboardu: ' + ((e && e.message) || e); this._draw(); }
  }
}
if (!customElements.get('aurora-one-panel')) customElements.define('aurora-one-panel', AuroraOnePanel);

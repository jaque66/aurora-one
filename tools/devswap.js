/* Podmiana karty na wersje testowa (aurora-one-card-dev z /local/ao-dev/) tylko na tej stronie. Uzywa tools/perf.py i profile.py z AO_DEV=1.
   Wywolanie: await (devswap)(W) -> nowa karta (z ta sama konfiguracja i hass). */
(async function (W) {
  const fd = (r, t) => { const x = r.querySelector(t); if (x) return x; for (const e of r.querySelectorAll('*')) { if (e.shadowRoot) { const y = fd(e.shadowRoot, t); if (y) return y; } } return null; };
  const old = fd(W.document, 'aurora-one-card'); if (!old) return null;
  if (!W.customElements.get('aurora-one-card-dev')) await W.eval("import('/local/ao-dev/aurora-one-card.js?v=" + Date.now() + "')");
  await W.customElements.whenDefined('aurora-one-card-dev');
  const nc = W.document.createElement('aurora-one-card-dev'); nc.setConfig(old._config); nc.hass = old._hass; old.replaceWith(nc);
  const prop = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Object.getPrototypeOf(nc)), 'hass') ? null : null; void prop;
  /* dalsze aktualizacje z HA: przekazuj do nowej karty (stara jest odlaczona) */
  const ha = W.top.document.querySelector('home-assistant'); let last = ha.hass; const iv = W.setInterval(() => { if (!nc.isConnected) { W.clearInterval(iv); return; } const h = W.top.document.querySelector('home-assistant').hass; if (h !== last) { last = h; nc.hass = h; } }, 250);
  await new Promise((r) => W.setTimeout(r, 2500));
  return nc;
})

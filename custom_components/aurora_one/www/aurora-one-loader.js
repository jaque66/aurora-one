/* Aurora One - ladowanie karty i panelu. Wersja z version.json: aktualizacja dziala po odswiezeniu strony, bez restartu HA. */
const AO_BASE = new URL('.', import.meta.url).pathname;
let aoVer = '';
try { const r = await fetch(AO_BASE + 'version.json?_=' + Date.now(), {cache: 'no-store'}); aoVer = (await r.json()).v || ''; } catch (e) { aoVer = String(Date.now()); }
await import(AO_BASE + 'aurora-one-card.js?v=' + encodeURIComponent(aoVer));

"""Aurora One - kafelkowy dashboard dla Home Assistanta.

Integracja udostepnia plik karty (bez recznego dodawania zasobu Lovelace) i panel "Aurora One"
w pasku bocznym (tylko administrator): kreator nowych dashboardow i lista istniejacych.
"""
from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .backend import async_setup_backend
from .const import DOMAIN, LOADER, PANEL_ELEMENT, PANEL_URL, URL_BASE
from .config import async_setup_config
from .schedule import async_setup_schedules
from .bg import async_setup_bg
from .sport import async_setup_sport
from .kids import async_setup_kids
from .restart import async_setup_restart


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Pliki karty, ladowanie karty na kazdej stronie i panel w pasku bocznym."""
    data = hass.data.setdefault(DOMAIN, {})
    if not data.get("static"):
        www = Path(__file__).parent / "www"
        # z naglowkami cache: plik karty ma w adresie ?v=<wersja> (loader czyta version.json bez cache)
        await hass.http.async_register_static_paths([StaticPathConfig(URL_BASE, str(www), True)])
        data["static"] = True
    integration = await async_get_integration(hass, DOMAIN)
    url = f"{URL_BASE}/{LOADER}?v={integration.version}"
    data["url"] = url
    frontend.add_extra_js_url(hass, url)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title="Aurora One",
        sidebar_icon="mdi:view-dashboard-variant",
        module_url=url,
        require_admin=True,
        config={},
    )
    async_setup_backend(hass)   # skrot wczytanego kodu: czy po aktualizacji potrzebny jest restart (2.2)
    await async_setup_config(hass)   # konfiguracja dashboardow (2.0) + API WebSocket
    await async_setup_schedules(hass)   # harmonogram blokad urzadzen (np. TV)
    await async_setup_bg(hass)   # obrazy tla (2.1)
    await async_setup_sport(hass)   # mecze pilki noznej i NBA (2.1)
    await async_setup_kids(hass)   # punkty dzieci (2.2)
    await async_setup_restart(hass)   # integracje czekajace na restart (2.6)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Usuniecie panelu i ladowania karty."""
    frontend.async_remove_panel(hass, PANEL_URL, warn_if_unknown=False)
    url = hass.data.get(DOMAIN, {}).get("url")
    if url:
        frontend.remove_extra_js_url(hass, url)
    return True

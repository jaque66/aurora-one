"""Konfiguracja dashboardow Aurora One w integracji (plan 2.0, etap 2).

Jedno miejsce na ustawienia kazdego dashboardu (pokoje, czujniki, pralka, alarm, blokady, Guard, paliwo, energia...):
magazyn HA `.storage/aurora_one.config`, klucz = sciezka dashboardu (np. "aurora-one-dash").

Dla dashboardu przechowywane sa:
  cfg   - ustawienia domu (dawne pole `cfg` w YAML karty),
  opts  - opcje karty (motyw, kalendarze, TV ...; dawne pola YAML obok `type`),
  rev   - numer wersji (rosnie przy kazdym zapisie; zapis z nieaktualnym `rev` jest odrzucany),
  at    - czas ostatniej zmiany, src - skad pochodzi zmiana (migration / editor / restore / options).
Przed kazda zmiana poprzednia wersja trafia do kopii (ostatnie KEEP na dashboard), mozna ja przywrocic.

API WebSocket (karta, panel, edytor):
  aurora_one/config/get        {dashboard}                     -> {cfg, opts, rev, at, src} albo null
  aurora_one/config/subscribe  {dashboard}                     -> jak get, potem zdarzenia przy kazdej zmianie
  aurora_one/config/set        {dashboard, cfg?, opts?, rev?, src?}   (administrator)
  aurora_one/config/migrate    {dashboard, cfg, opts?}         (administrator) - tylko gdy nie ma jeszcze konfiguracji
  aurora_one/config/backups    {dashboard}                     -> lista kopii (bez tresci)
  aurora_one/config/restore    {dashboard, at}                 (administrator)
  aurora_one/layout/set        {dashboard, value}              (administrator albo osoba z prawem do ukladania: cfg.household[<konto>].edit)
  aurora_one/household/me      {dashboard, start, dock, hide}  (zalogowana osoba - tylko wlasny wpis; konto „wspolny ekran” nie)
  aurora_one/config/list                                       -> dashboardy z konfiguracja (dla panelu)
  aurora_one/config/delete     {dashboard}                     (administrator) - po usunieciu dashboardu; kopie zostaja
"""
from __future__ import annotations

import copy
import logging
import time
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)
STORE_KEY = f"{DOMAIN}.config"
STORE_VER = 1
KEEP = 20
SIGNAL = f"{DOMAIN}_config_changed"
DASH = vol.All(str, vol.Match(r"^[a-z0-9][a-z0-9_-]{0,63}$"))
SRC = vol.In(["migration", "editor", "restore", "options", "wizard", "api"])


class ConfigStore:
    """Konfiguracje dashboardow i ich kopie (w pamieci + zapis z opoznieniem do .storage)."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.store = Store(hass, STORE_VER, STORE_KEY)
        self.data: dict[str, Any] = {"dash": {}, "bak": {}}

    async def async_load(self) -> None:
        d = await self.store.async_load()
        if isinstance(d, dict):
            self.data = {"dash": d.get("dash") or {}, "bak": d.get("bak") or {}}

    def get(self, dash: str) -> dict | None:
        c = self.data["dash"].get(dash)
        return copy.deepcopy(c) if c else None

    def list(self) -> list[dict]:
        return [{"dashboard": k, "rev": v.get("rev", 0), "at": v.get("at", 0), "src": v.get("src", ""), "rooms": len((v.get("cfg") or {}).get("rooms") or []), "backups": len(self.data["bak"].get(k) or [])} for k, v in sorted(self.data["dash"].items())]

    def backups(self, dash: str) -> list[dict]:
        return [{"at": b["at"], "rev": b.get("rev", 0), "src": b.get("src", ""), "rooms": len((b.get("cfg") or {}).get("rooms") or [])} for b in reversed(self.data["bak"].get(dash) or [])]

    async def async_put(self, dash: str, cfg: dict | None, opts: dict | None, src: str, rev: int | None = None, backup: bool = True) -> dict:
        """Zapis (cfg / opts zastepuja calosc; None = bez zmian). Poprzednia wersja -> kopia (poza wlasnymi ustawieniami osoby)."""
        cur = self.data["dash"].get(dash)
        if rev is not None and cur and rev != cur.get("rev", 0):
            raise ValueError("conflict")
        if cur and backup:
            bak = self.data["bak"].setdefault(dash, [])
            bak.append(copy.deepcopy(cur))
            del bak[:-KEEP]
        new = {
            "cfg": copy.deepcopy(cfg) if cfg is not None else (cur or {}).get("cfg", {}),
            "opts": copy.deepcopy(opts) if opts is not None else (cur or {}).get("opts", {}),
            "rev": ((cur or {}).get("rev", 0)) + 1,
            "at": round(time.time(), 3),
            "src": src,
        }
        self.data["dash"][dash] = new
        await self.store.async_save(self.data)
        async_dispatcher_send(self.hass, SIGNAL, dash)
        return copy.deepcopy(new)

    async def async_delete(self, dash: str) -> bool:
        cur = self.data["dash"].pop(dash, None)
        if not cur:
            return False
        bak = self.data["bak"].setdefault(dash, [])
        bak.append(cur)
        del bak[:-KEEP]
        await self.store.async_save(self.data)
        async_dispatcher_send(self.hass, SIGNAL, dash)
        return True

    async def async_restore(self, dash: str, at: float) -> dict:
        b = next((x for x in (self.data["bak"].get(dash) or []) if abs(x["at"] - at) < 0.0005), None)
        if not b:
            raise KeyError("not_found")
        return await self.async_put(dash, b.get("cfg") or {}, b.get("opts") or {}, "restore")


async def async_setup_config(hass: HomeAssistant) -> ConfigStore:
    data = hass.data.setdefault(DOMAIN, {})
    if data.get("config"):
        return data["config"]
    cs = ConfigStore(hass)
    await cs.async_load()
    data["config"] = cs
    for cmd in (ws_get, ws_subscribe, ws_set, ws_migrate, ws_backups, ws_restore, ws_list, ws_delete, ws_layout_set, ws_me_set):
        websocket_api.async_register_command(hass, cmd)
    return cs


def _cs(hass: HomeAssistant) -> ConfigStore:
    return hass.data[DOMAIN]["config"]


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/config/get", vol.Required("dashboard"): DASH})
@callback
def ws_get(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], _cs(hass).get(msg["dashboard"]))


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/config/subscribe", vol.Required("dashboard"): DASH})
@callback
def ws_subscribe(hass: HomeAssistant, connection, msg) -> None:
    dash = msg["dashboard"]

    @callback
    def _changed(d: str) -> None:
        if d == dash:
            connection.send_message(websocket_api.event_message(msg["id"], _cs(hass).get(dash)))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL, _changed)
    connection.send_result(msg["id"])
    connection.send_message(websocket_api.event_message(msg["id"], _cs(hass).get(dash)))


@websocket_api.require_admin
@websocket_api.websocket_command({
    vol.Required("type"): "aurora_one/config/set", vol.Required("dashboard"): DASH,
    vol.Optional("cfg"): dict, vol.Optional("opts"): dict, vol.Optional("rev"): int, vol.Optional("src", default="api"): SRC,
})
@websocket_api.async_response
async def ws_set(hass: HomeAssistant, connection, msg) -> None:
    if "cfg" not in msg and "opts" not in msg:
        connection.send_error(msg["id"], "invalid_format", "cfg or opts required")
        return
    try:
        res = await _cs(hass).async_put(msg["dashboard"], msg.get("cfg"), msg.get("opts"), msg["src"], msg.get("rev"))
    except ValueError:
        connection.send_error(msg["id"], "conflict", "configuration changed elsewhere")
        return
    connection.send_result(msg["id"], res)


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/config/migrate", vol.Required("dashboard"): DASH, vol.Required("cfg"): dict, vol.Optional("opts", default={}): dict})
@websocket_api.async_response
async def ws_migrate(hass: HomeAssistant, connection, msg) -> None:
    """Przeniesienie ustawien z YAML dashboardu (1.x) - tylko gdy integracja nie ma jeszcze konfiguracji tego dashboardu."""
    cs, dash = _cs(hass), msg["dashboard"]
    cur = cs.get(dash)
    if cur:
        connection.send_result(msg["id"], {"migrated": False, "config": cur})
        return
    res = await cs.async_put(dash, msg["cfg"], msg["opts"], "migration")
    _LOGGER.info("Aurora One: ustawienia dashboardu %s przeniesione do integracji (%d pokoi)", dash, len(msg["cfg"].get("rooms") or []))
    connection.send_result(msg["id"], {"migrated": True, "config": res})


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/config/backups", vol.Required("dashboard"): DASH})
@callback
def ws_backups(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], _cs(hass).backups(msg["dashboard"]))


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/config/restore", vol.Required("dashboard"): DASH, vol.Required("at"): vol.Coerce(float)})
@websocket_api.async_response
async def ws_restore(hass: HomeAssistant, connection, msg) -> None:
    try:
        res = await _cs(hass).async_restore(msg["dashboard"], msg["at"])
    except KeyError:
        connection.send_error(msg["id"], "not_found", "backup not found")
        return
    connection.send_result(msg["id"], res)


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/config/list"})
@callback
def ws_list(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], _cs(hass).list())


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/config/delete", vol.Required("dashboard"): DASH})
@websocket_api.async_response
async def ws_delete(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], {"deleted": await _cs(hass).async_delete(msg["dashboard"])})


def may_edit_layout(cs: ConfigStore, dash: str, user: Any) -> bool:
    """Uklad zmienia administrator albo konto z `edit: true` w ustawieniach tego dashboardu (zapisuje je tylko administrator)."""
    if user is None:
        return False
    if user.is_admin:
        return True
    people = ((cs.data["dash"].get(dash) or {}).get("cfg") or {}).get("household")
    me = people.get(user.id) if isinstance(people, dict) else None
    return isinstance(me, dict) and me.get("edit") is True


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/layout/set", vol.Required("dashboard"): DASH, vol.Required("value"): dict})
@websocket_api.async_response
async def ws_layout_set(hass: HomeAssistant, connection, msg) -> None:
    """Zapis ukladu dashboardu przez osobe bez uprawnien administratora (poprzednia wersja trafia do kopii)."""
    dash = msg["dashboard"]
    if not may_edit_layout(_cs(hass), dash, connection.user):
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "no permission to edit the layout")
        return
    from homeassistant.components.frontend.storage import async_system_store

    store = await async_system_store(hass)
    old = store.data.get(f"aurora_layout:{dash}")
    if isinstance(old, dict) and old and old != msg["value"]:
        prev = store.data.get(f"aurora_bak:{dash}")
        prev = list(prev) if isinstance(prev, list) else []
        if not prev or not isinstance(prev[0], dict) or prev[0].get("v") != old:
            prev.insert(0, {"t": int(time.time() * 1000), "u": connection.user.name or "", "v": old})
            await store.async_set_item(f"aurora_bak:{dash}", prev[:10])
    await store.async_set_item(f"aurora_layout:{dash}", msg["value"])
    connection.send_result(msg["id"])


VIEW = vol.All(str, vol.Match(r"^[A-Za-z0-9_:.-]{1,80}$"))


@websocket_api.websocket_command({
    vol.Required("type"): "aurora_one/household/me", vol.Required("dashboard"): DASH,
    vol.Required("start"): vol.Any("", VIEW), vol.Required("dock"): vol.All([VIEW], vol.Length(max=60)), vol.Required("hide"): vol.All([VIEW], vol.Length(max=60)),
})
@websocket_api.async_response
async def ws_me_set(hass: HomeAssistant, connection, msg) -> None:
    """Wlasne ustawienia zalogowanej osoby: strona startowa, dock, ukryte widoki. Pol administratora (hide, edit, shared) nie zmienia."""
    cs, dash, uid = _cs(hass), msg["dashboard"], connection.user.id
    cur = cs.get(dash)
    if not cur:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "dashboard has no configuration")
        return
    cfg = cur.get("cfg") or {}
    people = cfg.get("household")
    people = people if isinstance(people, dict) else {}
    me = people.get(uid)
    me = me if isinstance(me, dict) else {}
    if me.get("shared") is True:
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "shared screen account")
        return
    for key, val in (("start", msg["start"]), ("dock", msg["dock"]), ("hideMe", msg["hide"])):
        if val:
            me[key] = val
        else:
            me.pop(key, None)
    if me:
        people[uid] = me
    else:
        people.pop(uid, None)
    if people:
        cfg["household"] = people
    else:
        cfg.pop("household", None)
    res = await cs.async_put(dash, cfg, None, "person", backup=False)
    connection.send_result(msg["id"], {"rev": res["rev"], "me": me})

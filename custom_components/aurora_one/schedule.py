"""Harmonogram blokad urzadzen (np. telewizora): o ustalonych godzinach wlacza i wylacza przelacznik blokady.

Regula: dni tygodnia (0 = poniedzialek), poczatek i koniec ("HH:MM"). O poczatku blokada sie wlacza, o koncu wylacza
(gdy koniec jest wczesniej niz poczatek, konczy sie nastepnego dnia). Reczna zmiana obowiazuje do nastepnej pory z harmonogramu.
"""
from __future__ import annotations

from datetime import datetime, timedelta
import logging

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)
STORE_KEY = f"{DOMAIN}.lock_schedules"
STORE_VER = 1
TIME = vol.Match(r"^([01]\d|2[0-3]):[0-5]\d$")
RULE = vol.Schema({vol.Required("days"): [vol.All(int, vol.Range(min=0, max=6))], vol.Required("from"): TIME, vol.Required("to"): TIME}, extra=vol.REMOVE_EXTRA)


def _due(rules: list, now: datetime) -> str | None:
    """Co zrobic teraz (dokladnie ta minuta): 'on', 'off' albo nic."""
    hm, wd = now.strftime("%H:%M"), now.weekday()
    act = None
    for r in rules:
        days = r.get("days") or []
        if r.get("from") == hm and wd in days:
            act = "on"
        to = r.get("to")
        if to == hm:
            start_day = wd if to > r.get("from", "") else (wd - 1) % 7   # koniec po polnocy - regula z poprzedniego dnia
            if start_day in days:
                act = act or "off"
    return act


async def async_setup_schedules(hass: HomeAssistant) -> None:
    data = hass.data.setdefault(DOMAIN, {})
    if data.get("sched"):
        return
    store = Store(hass, STORE_VER, STORE_KEY)
    sched = (await store.async_load()) or {"locks": {}}
    data["sched"] = {"store": store, "data": sched}

    @callback
    def _tick(now: datetime) -> None:
        now = dt_util.as_local(now)
        for ent, cfg in (data["sched"]["data"].get("locks") or {}).items():
            if not cfg.get("on", True):
                continue
            act = _due(cfg.get("rules") or [], now)
            st = hass.states.get(ent)
            if not act or not st:
                continue
            want = "on" if act == "on" else "off"
            if st.state != want:
                dom = ent.split(".")[0]
                svc_dom = dom if dom in ("input_boolean", "switch") else "homeassistant"
                hass.async_create_task(hass.services.async_call(svc_dom, "turn_" + want, {"entity_id": ent}, blocking=False))
                _LOGGER.info("Harmonogram blokady: %s -> %s", ent, want)

    data["sched"]["unsub"] = async_track_time_change(hass, _tick, second=0)
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_set)


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/lock_schedules"})
@callback
def ws_get(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], hass.data[DOMAIN]["sched"]["data"])


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/lock_schedule_set", vol.Required("entity_id"): str, vol.Required("rules"): [RULE], vol.Optional("on", default=True): bool})
@websocket_api.async_response
async def ws_set(hass: HomeAssistant, connection, msg) -> None:
    S = hass.data[DOMAIN]["sched"]
    locks = S["data"].setdefault("locks", {})
    if msg["rules"]:
        locks[msg["entity_id"]] = {"rules": msg["rules"], "on": msg["on"]}
    else:
        locks.pop(msg["entity_id"], None)
    await S["store"].async_save(S["data"])
    connection.send_result(msg["id"], S["data"])

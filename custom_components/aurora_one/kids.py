"""Punkty dzieci za obowiazki (2.2).

Obowiazki sa zwyklymi listami zadan HA (todo.*); tu trzymane sa tylko punkty: magazyn `.storage/aurora_one.kids`.
Punkty przyznaje wylacznie rodzic: administrator HA albo konto z listy `todo.editors` w ustawieniach dashboardu.

  aurora_one/kids/subscribe                               -> {pts: {lista: {t, w}}, val: {lista: {uid: n}}, can}
  aurora_one/kids/award  {entity_id, uid, undo?}  (rodzic) - to samo zadanie liczy sie raz dziennie; undo cofa dzisiejsze
  aurora_one/kids/value  {entity_id, uid, value}  (rodzic) - ile punktow za zadanie

Akcja HA `aurora_one.kids_award` {entity_id, uid, undo?} (2.4) - to samo co kids/award, dla automatyzacji (np. przycisk w powiadomieniu).
"""
from __future__ import annotations

from datetime import timedelta
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError, Unauthorized
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN

SIGNAL = f"{DOMAIN}_kids_changed"
TODO = cv.entity_domain("todo")
UID = vol.All(str, vol.Length(min=1, max=255))


def _today() -> str:
    return dt_util.now().date().isoformat()


def _week() -> str:
    d = dt_util.now().date()
    return (d - timedelta(days=d.weekday())).isoformat()


class KidsStore:
    """Punkty: {lista: {total, week, wsum, val: {uid: n}, done: {uid: [dzien, pkt]}}}."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.store = Store(hass, 1, f"{DOMAIN}.kids")
        self.data: dict[str, Any] = {}

    async def async_load(self) -> None:
        d = await self.store.async_load()
        self.data = d if isinstance(d, dict) else {}

    def _kid(self, entity: str) -> dict:
        k = self.data.setdefault(entity, {"total": 0, "week": _week(), "wsum": 0, "val": {}, "done": {}})
        if k["week"] != _week():
            k["week"], k["wsum"] = _week(), 0
        return k

    def snapshot(self) -> dict:
        w = _week()
        return {
            "pts": {e: {"t": k["total"], "w": k["wsum"] if k["week"] == w else 0} for e, k in self.data.items()},
            "val": {e: dict(k["val"]) for e, k in self.data.items()},
        }

    @callback
    def _changed(self) -> None:
        self.store.async_delay_save(lambda: self.data, 2)
        async_dispatcher_send(self.hass, SIGNAL)

    @callback
    def award(self, entity: str, uid: str, undo: bool) -> None:
        k, today = self._kid(entity), _today()
        k["done"] = {u: d for u, d in k["done"].items() if d[0] == today}
        if undo:
            d = k["done"].pop(uid, None)
            if not d:
                return
            pts = -d[1]
        else:
            if uid in k["done"]:
                return
            pts = k["val"].get(uid, 1)
            k["done"][uid] = [today, pts]
        k["total"] = max(0, k["total"] + pts)
        k["wsum"] = max(0, k["wsum"] + pts)
        self._changed()

    @callback
    def value(self, entity: str, uid: str, value: int) -> None:
        self._kid(entity)["val"][uid] = value
        self._changed()


def _parent(hass: HomeAssistant, user) -> bool:
    """Administrator albo konto z listy edytorow zadan (nazwa lub id) w ktoryms dashboardzie."""
    if user is None:
        return False
    if user.is_admin:
        return True
    cs = hass.data.get(DOMAIN, {}).get("config")
    name = (user.name or "").lower()
    for d in (cs.data["dash"].values() if cs else ()):
        todo = (d.get("cfg") or {}).get("todo") or {}
        for x in (todo.get("editors") or []) if isinstance(todo, dict) else []:
            if x == user.id or (name and str(x).lower() == name):
                return True
    return False


async def async_setup_kids(hass: HomeAssistant) -> None:
    data = hass.data.setdefault(DOMAIN, {})
    if data.get("kids"):
        return
    ks = KidsStore(hass)
    await ks.async_load()
    data["kids"] = ks
    for cmd in (ws_subscribe, ws_award, ws_value):
        websocket_api.async_register_command(hass, cmd)

    async def _award(call: ServiceCall) -> None:
        """Automatyzacja (bez uzytkownika) albo rodzic; dziecko nie przyzna sobie punktow."""
        if call.context.user_id and not _parent(hass, await hass.auth.async_get_user(call.context.user_id)):
            raise Unauthorized(context=call.context)
        if hass.states.get(call.data["entity_id"]) is None:
            raise ServiceValidationError(f"{call.data['entity_id']} not found")
        ks.award(call.data["entity_id"], call.data["uid"], call.data["undo"])

    hass.services.async_register(DOMAIN, "kids_award", _award, vol.Schema({vol.Required("entity_id"): TODO, vol.Required("uid"): UID, vol.Optional("undo", default=False): cv.boolean}))


def _guard(hass: HomeAssistant, connection, msg) -> KidsStore | None:
    if not _parent(hass, connection.user):
        connection.send_error(msg["id"], "unauthorized", "only parents can change points")
        return None
    if hass.states.get(msg["entity_id"]) is None:
        connection.send_error(msg["id"], "not_found", "list not found")
        return None
    return hass.data[DOMAIN]["kids"]


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/kids/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection, msg) -> None:
    @callback
    def _send() -> None:
        connection.send_message(websocket_api.event_message(msg["id"], {**hass.data[DOMAIN]["kids"].snapshot(), "can": _parent(hass, connection.user)}))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL, _send)
    connection.send_result(msg["id"])
    _send()


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/kids/award", vol.Required("entity_id"): TODO, vol.Required("uid"): UID, vol.Optional("undo", default=False): bool})
@callback
def ws_award(hass: HomeAssistant, connection, msg) -> None:
    if ks := _guard(hass, connection, msg):
        ks.award(msg["entity_id"], msg["uid"], msg["undo"])
        connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/kids/value", vol.Required("entity_id"): TODO, vol.Required("uid"): UID, vol.Required("value"): vol.All(int, vol.Range(min=1, max=100))})
@callback
def ws_value(hass: HomeAssistant, connection, msg) -> None:
    if ks := _guard(hass, connection, msg):
        ks.value(msg["entity_id"], msg["uid"], msg["value"])
        connection.send_result(msg["id"])

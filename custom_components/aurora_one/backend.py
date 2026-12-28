"""Skrot kodu integracji wczytanego przez HA (2.2).

HA wczytuje pliki .py tylko przy starcie. Karta porownuje ten skrot z polem `b` w www/version.json (zapisuje je tools/build.py):
taki sam - po aktualizacji wystarczy odswiezyc strone, inny - potrzebne jest ponowne uruchomienie HA.
"""
from __future__ import annotations

import hashlib
from pathlib import Path

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback


def _digest() -> str:
    h = hashlib.sha256()
    for f in sorted(Path(__file__).parent.glob("*.py"), key=lambda x: x.name):
        h.update(f.name.encode() + b"\0" + f.read_bytes().replace(b"\r\n", b"\n") + b"\0")
    return h.hexdigest()[:12]


LOADED = _digest()   # raz, przy wczytaniu modulu (przeladowanie integracji nie wczytuje kodu ponownie)


@callback
def async_setup_backend(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_info)


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/backend"})
@callback
def ws_info(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], {"hash": LOADED})

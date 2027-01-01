"""Integracje czekajace na restart HA (2.6).

HA wczytuje kod integracji raz. Po instalacji, aktualizacji lub usunieciu integracji w custom_components pliki na dysku
roznia sie od dzialajacego kodu, a HA nie zglasza tego w Naprawach. Porownujemy wersje zapamietane przy starcie z manifestami na dysku.
Aurora One pomijamy - ma dokladniejsze sprawdzenie (backend.py).
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_custom_components

from .const import DOMAIN

SEEN = f"{DOMAIN}_custom_versions"


def find_changes(root: Path, seen: dict[str, list[str]], known: set[str], imported: set[str]) -> list[dict]:
    """seen: {domena: [nazwa, wersja]} przy starcie, known: domeny znane teraz HA, imported: domeny z wczytanym kodem."""
    disk: dict[str, tuple[str, str]] = {}
    for f in root.glob("*/manifest.json"):
        try:
            m = json.loads(f.read_text(encoding="utf-8"))
            disk[str(m["domain"])] = (str(m.get("name") or m["domain"]), str(m.get("version") or ""))
        except (OSError, ValueError, KeyError, TypeError):   # manifest w trakcie podmiany albo uszkodzony: ten folder pomijamy
            disk[f.parent.name] = ("", "")
    out = []
    for d, (name, ver) in disk.items():
        if d == DOMAIN or not name:
            continue
        if d not in seen:
            if d not in known:   # swieza instalacja; integracje znana juz HA mozna dodac bez restartu
                out.append({"domain": d, "name": name, "old": "", "new": ver})
        elif seen[d][1] != ver and d in imported:
            out.append({"domain": d, "name": name, "old": seen[d][1], "new": ver})
    for d, (name, ver) in seen.items():
        if d != DOMAIN and d not in disk and d in imported and not (root / d).exists():
            out.append({"domain": d, "name": name, "old": ver, "new": ""})
    return sorted(out, key=lambda x: x["name"].lower())


async def _known(hass: HomeAssistant) -> dict[str, list[str]]:
    return {d: [i.name, str(i.version or "")] for d, i in (await async_get_custom_components(hass)).items()}


async def async_setup_restart(hass: HomeAssistant) -> None:
    if SEEN not in hass.data:   # raz na uruchomienie HA (przeladowanie Aurora One nie zeruje listy)
        hass.data[SEEN] = await _known(hass)
    websocket_api.async_register_command(hass, ws_restart)


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/restart_needed"})
@websocket_api.async_response
async def ws_restart(hass: HomeAssistant, connection, msg) -> None:
    known, seen = await _known(hass), hass.data[SEEN]
    imported = {m.split(".")[1] for m in list(sys.modules) if m.startswith("custom_components.")}
    res = await hass.async_add_executor_job(find_changes, Path(hass.config.path("custom_components")), dict(seen), set(known), imported)
    for d, v in known.items():   # dodane bez restartu: od teraz pilnujemy takze ich aktualizacji
        seen.setdefault(d, v)
    connection.send_result(msg["id"], {"items": res})

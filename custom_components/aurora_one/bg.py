"""Obrazy tla Aurora One (2.1).

Obrazy wgrane z karty (juz zmniejszone w przegladarce) trafiaja do katalogu `<config>/aurora_one_bg`
i sa serwowane pod `/aurora_one_bg/<skrot>.<ext>` - nazwa to skrot tresci, wiec plik mozna buforowac na zawsze.
Ustawienia tla (ktory obraz, przyciemnienie, rozmycie...) sa w opcjach dashboardu (`opts.bg`, config.py).

API WebSocket:
  aurora_one/bg/list                         -> [{name, url, size, at}]
  aurora_one/bg/upload {data, ext}           (administrator) data = base64 -> {name, url, size, at}
  aurora_one/bg/delete {name}                (administrator); obraz uzywany w pokoju albo widoku ktoregokolwiek dashboardu = blad `in_use`
"""
from __future__ import annotations

import base64
import binascii
import hashlib
import os
from pathlib import Path

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant

from .const import DOMAIN

BG_URL = "/aurora_one_bg"
BG_DIR = "aurora_one_bg"
MAX_BYTES = 4 * 1024 * 1024
MAX_FILES = 150
MAGIC = {"webp": (b"RIFF", 8, b"WEBP"), "jpeg": (b"\xff\xd8\xff", 0, b""), "png": (b"\x89PNG", 0, b"")}
NAME = vol.All(str, vol.Match(r"^[0-9a-f]{16}\.(webp|jpeg|png)$"))


def _dir(hass: HomeAssistant) -> Path:
    return Path(hass.config.path(BG_DIR))


def _in_use(hass: HomeAssistant, name: str) -> bool:
    """Czy obraz jest zdjeciem pokoju albo widoku (`rooms[].img/imgN`, `viewImg`) w zapisanych ustawieniach dowolnego dashboardu."""
    st = (hass.data.get(DOMAIN) or {}).get("config")
    url = f"{BG_URL}/{name}"
    for d in (st.data["dash"] if st else {}).values():
        cfg = d.get("cfg") or {}
        views = cfg.get("viewImg")
        for x in [*(cfg.get("rooms") or []), *(views.values() if isinstance(views, dict) else [])]:
            if isinstance(x, dict) and url in (x.get("img"), x.get("imgN")):
                return True
    return False


def _info(p: Path) -> dict:
    st = p.stat()
    return {"name": p.name, "url": f"{BG_URL}/{p.name}", "size": st.st_size, "at": round(st.st_mtime, 3)}


def _list(d: Path) -> list[dict]:
    if not d.is_dir():
        return []
    files = [p for p in d.iterdir() if p.is_file() and p.suffix in (".webp", ".jpeg", ".png")]
    return [_info(p) for p in sorted(files, key=lambda p: p.stat().st_mtime, reverse=True)]


def _save(d: Path, raw: bytes, ext: str) -> dict:
    d.mkdir(parents=True, exist_ok=True)
    if len(_list(d)) >= MAX_FILES:
        raise ValueError("too_many")
    p = d / f"{hashlib.sha256(raw).hexdigest()[:16]}.{ext}"
    if not p.exists():
        tmp = p.with_suffix(".tmp")
        tmp.write_bytes(raw)
        os.replace(tmp, p)
    return _info(p)


async def async_setup_bg(hass: HomeAssistant) -> None:
    data = hass.data.setdefault(DOMAIN, {})
    if data.get("bg"):
        return
    d = _dir(hass)
    await hass.async_add_executor_job(lambda: d.mkdir(parents=True, exist_ok=True))
    await hass.http.async_register_static_paths([StaticPathConfig(BG_URL, str(d), True)])
    for cmd in (ws_list, ws_upload, ws_delete):
        websocket_api.async_register_command(hass, cmd)
    data["bg"] = True


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/bg/list"})
@websocket_api.async_response
async def ws_list(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], await hass.async_add_executor_job(_list, _dir(hass)))


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/bg/upload", vol.Required("data"): str, vol.Required("ext"): vol.In(list(MAGIC))})
@websocket_api.async_response
async def ws_upload(hass: HomeAssistant, connection, msg) -> None:
    try:
        raw = base64.b64decode(msg["data"], validate=True)
    except (binascii.Error, ValueError):
        connection.send_error(msg["id"], "invalid_format", "data is not base64")
        return
    head, off, tag = MAGIC[msg["ext"]]
    if len(raw) > MAX_BYTES or not raw.startswith(head) or (tag and raw[off:off + len(tag)] != tag):
        connection.send_error(msg["id"], "invalid_format", "not an image of this type or too large")
        return
    try:
        res = await hass.async_add_executor_job(_save, _dir(hass), raw, msg["ext"])
    except ValueError:
        connection.send_error(msg["id"], "too_many", f"limit of {MAX_FILES} images")
        return
    connection.send_result(msg["id"], res)


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/bg/delete", vol.Required("name"): NAME})
@websocket_api.async_response
async def ws_delete(hass: HomeAssistant, connection, msg) -> None:
    if _in_use(hass, msg["name"]):
        connection.send_error(msg["id"], "in_use", "image is used in a room or view")
        return
    p = _dir(hass) / msg["name"]
    ok = await hass.async_add_executor_job(lambda: p.is_file() and (p.unlink() or True))
    connection.send_result(msg["id"], {"deleted": bool(ok)})

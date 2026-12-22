"""Aurora One - dodanie integracji (bez ustawien) i „Konfiguruj”: ustawienia dashboardow zapisane w integracji (2.0)."""
from __future__ import annotations

from datetime import datetime
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers import selector

from .const import DOMAIN

SRC_PL = {"migration": "z YAML", "editor": "edytor", "restore": "przywrócenie", "wizard": "kreator", "options": "Konfiguruj", "api": "API"}


class AuroraOneConfigFlow(ConfigFlow, domain=DOMAIN):
    """Jedna instancja, bez pol - po dodaniu pojawia sie panel Aurora One."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title="Aurora One", data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return AuroraOneOptionsFlow()


class AuroraOneOptionsFlow(OptionsFlow):
    """Konfiguruj: wybor dashboardu, potem edycja ustawien (YAML), przywrocenie kopii albo usuniecie."""

    def __init__(self) -> None:
        self._dash = ""

    def _cs(self):
        return (self.hass.data.get(DOMAIN) or {}).get("config")

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        cs = self._cs()
        if cs is None:
            return self.async_abort(reason="not_loaded")
        L = cs.list()
        if not L:
            return self.async_abort(reason="no_dashboards")
        if user_input is not None:
            self._dash = user_input["dashboard"]
            return await self.async_step_dash()
        opts = [selector.SelectOptionDict(value=d["dashboard"], label=f'/{d["dashboard"]} · {d["rooms"]} · v{d["rev"]}') for d in L]
        return self.async_show_form(step_id="init", data_schema=vol.Schema({vol.Required("dashboard", default=L[0]["dashboard"]): selector.SelectSelector(selector.SelectSelectorConfig(options=opts, mode=selector.SelectSelectorMode.LIST))}))

    async def async_step_dash(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        c = self._cs().get(self._dash) or {}
        return self.async_show_menu(step_id="dash", menu_options=["edit", "restore", "delete"], description_placeholders={"dashboard": self._dash, "rooms": str(len((c.get("cfg") or {}).get("rooms") or [])), "rev": str(c.get("rev", 0))})

    async def async_step_edit(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        cs, errors = self._cs(), {}
        cur = cs.get(self._dash) or {}
        if user_input is not None:
            cfg, opts = user_input.get("cfg"), user_input.get("opts") or {}
            if not isinstance(cfg, dict) or not isinstance(opts, dict) or not isinstance(cfg.get("rooms", []), list):
                errors["base"] = "invalid"
            else:
                await cs.async_put(self._dash, cfg, opts, "options")
                return self.async_create_entry(data={})
        return self.async_show_form(step_id="edit", errors=errors, description_placeholders={"dashboard": self._dash}, data_schema=vol.Schema({
            vol.Required("cfg", default=cur.get("cfg") or {}): selector.ObjectSelector(),
            vol.Optional("opts", default=cur.get("opts") or {}): selector.ObjectSelector(),
        }))

    async def async_step_restore(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        cs = self._cs()
        B = cs.backups(self._dash)
        if not B:
            return self.async_abort(reason="no_backups")
        if user_input is not None:
            await cs.async_restore(self._dash, float(user_input["backup"]))
            return self.async_create_entry(data={})
        opts = [selector.SelectOptionDict(value=repr(b["at"]), label=f'{datetime.fromtimestamp(b["at"]).strftime("%Y-%m-%d %H:%M:%S")} · {SRC_PL.get(b["src"], b["src"])} · {b["rooms"]} · v{b["rev"]}') for b in B]
        return self.async_show_form(step_id="restore", description_placeholders={"dashboard": self._dash}, data_schema=vol.Schema({vol.Required("backup", default=opts[0]["value"]): selector.SelectSelector(selector.SelectSelectorConfig(options=opts, mode=selector.SelectSelectorMode.LIST))}))

    async def async_step_delete(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            if user_input.get("confirm"):
                await self._cs().async_delete(self._dash)
            return self.async_create_entry(data={})
        return self.async_show_form(step_id="delete", description_placeholders={"dashboard": self._dash}, data_schema=vol.Schema({vol.Required("confirm", default=False): selector.BooleanSelector()}))

"""Mecze pilki noznej i NBA dla Aurora One (2.1).

Zrodla:
  * ESPN (publiczne API wynikow, bez klucza) - ligi europejskie, puchary UEFA, reprezentacje, NBA;
  * API-Football (api-sports.io, darmowy klucz: 100 zapytan dziennie) - polskie ligi (Ekstraklasa, I liga, Puchar Polski).
    Klucz zapisuje administrator; zostaje w integracji (`.storage/aurora_one.sport`) i nigdy nie trafia do przegladarki.

Dane sa buforowane w pamieci: ESPN 10 min (1 min, gdy trwa mecz), tabele 1 h; API-Football oszczednie
(terminarz 3 h, mecze na zywo co 10 min jednym zapytaniem dla wszystkich lig, tabele 6 h) - z kontrola pozostalego limitu.

API WebSocket (kazdy uzytkownik, poza zapisem klucza):
  aurora_one/sport/info                              -> {key: bool, quota: int|None, leagues: {...}}
  aurora_one/sport/get {sport: soccer|nba, leagues}  -> {matches: [...], tables: {lg: [{name, rows}]}, errors: {lg: str}}
  aurora_one/sport/key {key}                          (administrator) pusty klucz = usun
"""
from __future__ import annotations

import asyncio
import logging
import re
import time
from datetime import datetime, timedelta, timezone

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

ESPN = "https://site.api.espn.com/apis/site/v2/sports"
ESPN_ST = "https://site.api.espn.com/apis/v2/sports"
AF = "https://v3.football.api-sports.io"
# ligi ESPN (id w karcie = kod ESPN)
ESPN_SOCCER = ["eng.1", "esp.1", "ger.1", "ita.1", "fra.1", "ned.1", "por.1", "uefa.champions", "uefa.europa", "uefa.europa.conf",
               "fifa.world", "fifa.worldq.uefa", "uefa.nations", "uefa.euro"]
CUPS = {"uefa.champions", "uefa.europa", "uefa.europa.conf", "fifa.world", "fifa.worldq.uefa", "uefa.nations", "uefa.euro"}
# polskie ligi z API-Football: id w karcie -> (kraj, nazwa ligi w API-Football, typ)
AF_LEAGUES = {"pl.1": ("Poland", "Ekstraklasa", "League"), "pl.2": ("Poland", "I Liga", "League"), "pl.cup": ("Poland", "Cup", "Cup")}
PAST_D, NEXT_D = 3, 10
TIMEOUT = 15


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _season(d: datetime) -> int:
    """Sezon europejski: od lipca."""
    return d.year if d.month >= 7 else d.year - 1


class Sport:
    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.store = Store(hass, 1, f"{DOMAIN}.sport")
        self.key = ""
        self.quota: int | None = None
        self.cache: dict[str, tuple[float, object]] = {}
        self.locks: dict[str, asyncio.Lock] = {}
        self.af_ids: dict[str, int] = {}
        self.stale: dict[str, float] = {}   # klucz bufora -> czas (unix) starych danych oddanych po bledzie zrodla

    async def load(self) -> None:
        data = await self.store.async_load() or {}
        self.key = data.get("key", "")

    async def set_key(self, key: str) -> None:
        self.key = key.strip()
        self.quota = None
        self.af_ids = {}
        for k in [k for k in self.cache if k.startswith("af:")]:
            self.cache.pop(k, None)
        await self.store.async_save({"key": self.key})

    # ---------- pobieranie z buforem ----------
    async def _cached(self, ck: str, ttl: float, fn):
        hit = self.cache.get(ck)
        if hit and time.monotonic() - hit[0] < ttl:
            return hit[1]
        lock = self.locks.setdefault(ck, asyncio.Lock())
        async with lock:
            hit = self.cache.get(ck)
            if hit and time.monotonic() - hit[0] < ttl:
                return hit[1]
            try:
                val = await fn()
            except Exception as err:  # noqa: BLE001 - blad sieci: oddaj stare dane, jesli sa
                if hit:
                    _LOGGER.debug("sport %s: %s (stare dane)", ck, err)
                    self.stale[ck] = time.time() - (time.monotonic() - hit[0])
                    return hit[1]
                raise
            self.cache[ck] = (time.monotonic(), val)
            self.stale.pop(ck, None)
            return val

    async def _json(self, url: str, params: dict | None = None, headers: dict | None = None):
        s = async_get_clientsession(self.hass)
        async with s.get(url, params=params, headers=headers, timeout=TIMEOUT) as r:
            if headers and "x-apisports-key" in headers:
                rem = r.headers.get("x-ratelimit-requests-remaining")
                if rem is not None and rem.lstrip("-").isdigit():
                    self.quota = int(rem)
            r.raise_for_status()
            return await r.json(content_type=None)

    # ---------- ESPN ----------
    @staticmethod
    def _espn_match(ev: dict, lg: str) -> dict | None:
        c = (ev.get("competitions") or [{}])[0]
        st = (ev.get("status") or c.get("status") or {})
        ty = st.get("type") or {}
        side = {}
        for t in c.get("competitors") or []:
            tm = t.get("team") or {}
            side[t.get("homeAway")] = {
                "n": tm.get("shortDisplayName") or tm.get("displayName") or "", "f": tm.get("displayName") or "", "ab": tm.get("abbreviation") or "",
                "logo": tm.get("logo") or "", "s": t.get("score") if ty.get("state") != "pre" else None, "w": bool(t.get("winner")),
                "rec": ((t.get("records") or [{}])[0] or {}).get("summary", ""),
            }
        if "home" not in side or "away" not in side:
            return None
        notes = [n.get("headline") for n in (c.get("notes") or []) if n.get("headline")]
        return {"id": f"{lg}:{ev.get('id')}", "lg": lg, "t": ev.get("date"), "st": ty.get("state") or "pre", "done": bool(ty.get("completed")),
                "clock": ty.get("shortDetail") or st.get("displayClock") or "", "det": ty.get("detail") or "", "name": ty.get("name") or "",
                "h": side["home"], "a": side["away"], "note": notes[0] if notes else "", "venue": (c.get("venue") or {}).get("fullName", "")}

    async def _espn_soccer(self, lg: str) -> list[dict]:
        now = _now()
        months = {now.strftime("%Y%m")}
        if (now + timedelta(days=NEXT_D)).month != now.month:
            months.add((now + timedelta(days=NEXT_D)).strftime("%Y%m"))
        if (now - timedelta(days=PAST_D)).month != now.month:
            months.add((now - timedelta(days=PAST_D)).strftime("%Y%m"))
        out: list[dict] = []
        for m in sorted(months):
            async def f(m=m):
                d = await self._json(f"{ESPN}/soccer/{lg}/scoreboard", {"dates": m, "limit": 500})
                return [x for x in (self._espn_match(e, lg) for e in d.get("events") or []) if x]
            live = any(x["st"] == "in" for x in (self.cache.get(f"espn:{lg}:{m}") or (0, []))[1])
            out += await self._cached(f"espn:{lg}:{m}", 60 if live else 600, f)
        return out

    async def _espn_nba(self) -> list[dict]:
        now = _now()
        out: list[dict] = []
        for i in range(-2, 6):   # dni wg czasu USA: ESPN liczy dzien rozgrywek po swojemu - szerszy zakres i filtr nizej
            day = (now + timedelta(days=i)).strftime("%Y%m%d")
            async def f(day=day):
                d = await self._json(f"{ESPN}/basketball/nba/scoreboard", {"dates": day})
                return [x for x in (self._espn_match(e, "nba") for e in d.get("events") or []) if x]
            ck = f"espn:nba:{day}"
            live = any(x["st"] == "in" for x in (self.cache.get(ck) or (0, []))[1])
            out += await self._cached(ck, 60 if live else (600 if -1 <= i <= 1 else 3600), f)
        return out

    async def _espn_table(self, path: str, nba: bool) -> list[dict]:
        async def f():
            d = await self._json(f"{ESPN_ST}/{path}/standings")
            groups = d.get("children") or ([d] if d.get("standings") else [])
            res = []
            for g in groups:
                rows = []
                for e in (g.get("standings") or {}).get("entries") or []:
                    tm = e.get("team") or {}
                    S = {x.get("name"): x for x in e.get("stats") or []}
                    v = lambda k: (S.get(k) or {}).get("displayValue", "")  # noqa: E731
                    num = lambda k: (S.get(k) or {}).get("value")  # noqa: E731
                    logo = ((tm.get("logos") or [{}])[0] or {}).get("href", "")
                    if nba:
                        rows.append({"pos": int(num("playoffSeed") or 0), "n": tm.get("shortDisplayName") or tm.get("displayName", ""), "logo": logo,
                                     "w": v("wins"), "l": v("losses"), "pct": v("winPercent"), "gb": v("gamesBehind"), "str": v("streak"), "l10": v("Last Ten Games")})
                    else:
                        rows.append({"pos": int(num("rank") or 0), "n": tm.get("shortDisplayName") or tm.get("displayName", ""), "logo": logo,
                                     "p": v("gamesPlayed"), "w": v("wins"), "d": v("ties"), "l": v("losses"), "gd": v("pointDifferential"), "pts": v("points")})
                rows.sort(key=lambda r: r["pos"] or 999)
                if rows:
                    res.append({"name": g.get("name") or "", "rows": rows})
            return res
        return await self._cached(f"espn:t:{path}", 3600, f)

    # ---------- API-Football ----------
    def _af_h(self) -> dict:
        return {"x-apisports-key": self.key}

    def _af_low(self) -> bool:
        return self.quota is not None and self.quota < 8

    async def _af_id(self, lg: str) -> int | None:
        if lg in self.af_ids:
            return self.af_ids[lg]
        async def f():
            d = await self._json(f"{AF}/leagues", {"country": "Poland"}, self._af_h())
            if d.get("errors"):
                raise ValueError(str(d["errors"]))
            return [(x.get("league") or {}) for x in d.get("response") or []]
        L = await self._cached("af:leagues", 7 * 86400, f)
        for k, (_c, name, typ) in AF_LEAGUES.items():
            m = [x for x in L if (x.get("type") == typ) and (name.lower() == (x.get("name") or "").lower() or (typ == "Cup" and "cup" in (x.get("name") or "").lower() and "super" not in (x.get("name") or "").lower()))]
            if m:
                self.af_ids[k] = int(m[0]["id"])
        return self.af_ids.get(lg)

    @staticmethod
    def _af_match(x: dict, lg: str) -> dict:
        fx, tm, gl = x.get("fixture") or {}, x.get("teams") or {}, x.get("goals") or {}
        s = (fx.get("status") or {})
        short = s.get("short") or ""
        state = "in" if short in ("1H", "HT", "2H", "ET", "BT", "P", "LIVE", "INT", "SUSP") else "post" if short in ("FT", "AET", "PEN", "AWD", "WO") else "pre"
        clock = (f"{s.get('elapsed')}'" if s.get("elapsed") and short not in ("HT",) else "HT") if state == "in" else short
        sd = lambda t, g: {"n": (t or {}).get("name", ""), "f": (t or {}).get("name", ""), "ab": "", "logo": (t or {}).get("logo", ""),  # noqa: E731
                           "s": None if state == "pre" or g is None else str(g), "w": bool((t or {}).get("winner")), "rec": ""}
        return {"id": f"{lg}:{fx.get('id')}", "lg": lg, "t": fx.get("date"), "st": state, "done": state == "post", "clock": clock, "det": s.get("long") or "",
                "name": short, "h": sd(tm.get("home"), gl.get("home")), "a": sd(tm.get("away"), gl.get("away")),
                "note": ((x.get("league") or {}).get("round") or "") if lg == "pl.cup" else "", "venue": ((fx.get("venue") or {}).get("name") or "")}

    async def _af_fixtures(self, lg: str) -> list[dict]:
        lid = await self._af_id(lg)
        if not lid:
            raise ValueError("league_not_found")
        now = _now()
        async def f():
            if self._af_low():
                raise ValueError("quota")
            d = await self._json(f"{AF}/fixtures", {"league": lid, "season": _season(now), "from": (now - timedelta(days=PAST_D)).strftime("%Y-%m-%d"),
                                                     "to": (now + timedelta(days=NEXT_D)).strftime("%Y-%m-%d"), "timezone": "UTC"}, self._af_h())
            if d.get("errors"):
                raise ValueError(str(d["errors"]))
            return [self._af_match(x, lg) for x in d.get("response") or []]
        out = await self._cached(f"af:fx:{lg}", 3 * 3600, f)
        # trwa mecz (wg terminarza): wyniki na zywo jednym zapytaniem dla wszystkich polskich lig, co 10 min
        t0 = now - timedelta(hours=2, minutes=30)
        if any(m["st"] != "post" and m["t"] and t0 <= datetime.fromisoformat(m["t"].replace("Z", "+00:00")) <= now for m in out):
            try:
                live = await self._af_live()
                L = {m["id"]: m for m in live if m["lg"] == lg}
                out = [L.get(m["id"], m) for m in out]
            except Exception as err:  # noqa: BLE001
                _LOGGER.debug("sport live: %s", err)
        return out

    async def _af_live(self) -> list[dict]:
        ids = {v: k for k, v in self.af_ids.items()}
        async def f():
            if self._af_low():
                raise ValueError("quota")
            d = await self._json(f"{AF}/fixtures", {"live": "-".join(str(i) for i in ids), "timezone": "UTC"}, self._af_h())
            return [self._af_match(x, ids[(x.get("league") or {}).get("id")]) for x in d.get("response") or [] if (x.get("league") or {}).get("id") in ids]
        return await self._cached("af:live", 600, f)

    async def _af_table(self, lg: str) -> list[dict]:
        lid = await self._af_id(lg)
        if not lid or lg == "pl.cup":
            return []
        async def f():
            if self._af_low():
                raise ValueError("quota")
            d = await self._json(f"{AF}/standings", {"league": lid, "season": _season(_now())}, self._af_h())
            res = []
            for blk in d.get("response") or []:
                for grp in ((blk.get("league") or {}).get("standings") or []):
                    rows = [{"pos": r.get("rank") or 0, "n": (r.get("team") or {}).get("name", ""), "logo": (r.get("team") or {}).get("logo", ""),
                             "p": str((r.get("all") or {}).get("played", "")), "w": str((r.get("all") or {}).get("win", "")), "d": str((r.get("all") or {}).get("draw", "")),
                             "l": str((r.get("all") or {}).get("lose", "")), "gd": (("+" if (r.get("goalsDiff") or 0) > 0 else "") + str(r.get("goalsDiff", ""))), "pts": str(r.get("points", ""))} for r in grp]
                    if rows:
                        res.append({"name": (grp[0].get("group") or "") if len(blk["league"]["standings"]) > 1 else "", "rows": rows})
            return res
        return await self._cached(f"af:t:{lg}", 6 * 3600, f)

    # ---------- zbiorczo ----------
    async def get(self, sport: str, leagues: list[str]) -> dict:
        now = _now()
        lo, hi = now - timedelta(days=PAST_D), now + timedelta(days=NEXT_D)
        matches: list[dict] = []
        tables: dict[str, list] = {}
        errors: dict[str, str] = {}

        async def one(lg: str):
            try:
                if sport == "nba":
                    ms, tb = await self._espn_nba(), await self._espn_table("basketball/nba", True)
                elif lg in AF_LEAGUES:
                    if not self.key:
                        errors[lg] = "no_key"
                        return
                    ms = await self._af_fixtures(lg)
                    tb = await self._af_table(lg)
                elif lg in ESPN_SOCCER:
                    ms = await self._espn_soccer(lg)
                    tb = [] if lg in ("fifa.worldq.uefa", "uefa.nations", "fifa.world", "uefa.euro") else await self._espn_table(f"soccer/{lg}", False)
                else:
                    return
                matches.extend(ms)
                if tb:
                    tables[lg] = tb
            except Exception as err:  # noqa: BLE001
                errors[lg] = "quota" if "quota" in str(err) else "fetch"
                _LOGGER.debug("sport %s: %s", lg, err)

        L = ["nba"] if sport == "nba" else [x for x in dict.fromkeys(leagues) if x in ESPN_SOCCER or x in AF_LEAGUES][:20]
        mine = lambda ck: any(p in L for p in re.split("[:/]", ck))  # noqa: E731
        for ck in [ck for ck in self.stale if mine(ck)]:   # wpisy sprzed tego pobrania (nieaktualne klucze dni / miesiecy)
            self.stale.pop(ck, None)
        await asyncio.gather(*(one(x) for x in L))
        old = [t for ck, t in self.stale.items() if mine(ck)]
        seen, out = set(), []
        for m in matches:
            try:
                t = datetime.fromisoformat((m["t"] or "").replace("Z", "+00:00"))
            except ValueError:
                continue
            if m["id"] in seen or not (lo <= t <= hi or m["st"] == "in"):
                continue
            seen.add(m["id"])
            out.append(m)
        out.sort(key=lambda m: m["t"])
        return {"matches": out, "tables": tables, "errors": errors, "quota": self.quota, "at": now.isoformat(),
                "stale": datetime.fromtimestamp(min(old), timezone.utc).isoformat() if old else None}


async def async_setup_sport(hass: HomeAssistant) -> None:
    data = hass.data.setdefault(DOMAIN, {})
    if data.get("sport"):
        return
    sp = Sport(hass)
    await sp.load()
    data["sport"] = sp
    for cmd in (ws_info, ws_get, ws_key):
        websocket_api.async_register_command(hass, cmd)


def _sp(hass: HomeAssistant) -> Sport:
    return hass.data[DOMAIN]["sport"]


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/sport/info"})
@websocket_api.async_response
async def ws_info(hass: HomeAssistant, connection, msg) -> None:
    sp = _sp(hass)
    connection.send_result(msg["id"], {"key": bool(sp.key), "quota": sp.quota, "espn": ESPN_SOCCER, "af": list(AF_LEAGUES)})


@websocket_api.websocket_command({vol.Required("type"): "aurora_one/sport/get", vol.Required("sport"): vol.In(["soccer", "nba"]),
                                  vol.Optional("leagues", default=[]): [vol.All(str, vol.Length(max=40))]})
@websocket_api.async_response
async def ws_get(hass: HomeAssistant, connection, msg) -> None:
    connection.send_result(msg["id"], await _sp(hass).get(msg["sport"], msg["leagues"]))


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "aurora_one/sport/key", vol.Required("key"): vol.All(str, vol.Length(max=100))})
@websocket_api.async_response
async def ws_key(hass: HomeAssistant, connection, msg) -> None:
    sp = _sp(hass)
    key = msg["key"].strip()
    if key:   # sprawdzenie klucza (1 zapytanie /status - nie liczy sie do limitu)
        try:
            d = await sp._json(f"{AF}/status", None, {"x-apisports-key": key})
        except Exception as err:  # noqa: BLE001
            connection.send_error(msg["id"], "fetch", str(err))
            return
        if d.get("errors"):
            connection.send_error(msg["id"], "invalid_key", str(d["errors"]))
            return
        req = ((d.get("response") or {}).get("requests") or {})
        await sp.set_key(key)
        if isinstance(req.get("limit_day"), int) and isinstance(req.get("current"), int):
            sp.quota = req["limit_day"] - req["current"]
    else:
        await sp.set_key("")
    connection.send_result(msg["id"], {"key": bool(sp.key), "quota": sp.quota})

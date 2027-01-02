<p align="center">
  <img src="docs/banner-en.jpg" alt="Aurora One – one dashboard in three themes: Pulse, Studio and Material You" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Marketplace-custom_repository-41BDF5.svg?style=for-the-badge" alt="Marketplace – custom repository">
  <a href="https://github.com/jaque66/aurora-one/releases"><img src="https://img.shields.io/github/v/release/jaque66/aurora-one?style=for-the-badge&color=7aa8ff" alt="Release"></a>
  <img src="https://img.shields.io/badge/Home%20Assistant-2024.7%2B-18BCF2?style=for-the-badge&logo=homeassistant&logoColor=white" alt="Home Assistant 2024.7+">
  <a href="https://github.com/jaque66/aurora-one/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/jaque66/aurora-one/validate.yml?style=for-the-badge&label=validation" alt="Validation"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/jaque66/aurora-one?style=for-the-badge&color=5ee7c8" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/language-English%20%7C%20polski-b48cff?style=for-the-badge" alt="Language: English, Polish">
</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=jaque66&repository=aurora-one&category=integration"><img src="https://my.home-assistant.io/badges/marketplace_repository.svg" alt="Open in Marketplace"></a>
  <a href="https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora_one"><img src="https://my.home-assistant.io/badges/config_flow_start.svg" alt="Add integration"></a>
</p>

<p align="center"><a href="https://jaque66.github.io/aurora-demo/?lang=en"><b>▶ Open the interactive demo</b></a><br><sub>the full dashboard in your browser, on a made-up house – nothing to install</sub></p>

<p align="center"><a href="README.md">🇵🇱 Polski</a> · <b>🇬🇧 English</b></p>

**Aurora One** is a tile-based dashboard for Home Assistant: one tile screen for phone, tablet and desktop, three themes (Pulse, Studio, Material You), a built-in editor, a wizard that lays out the dashboard from your HA areas, and a screensaver with animated weather. The integration adds an **Aurora One** panel to the sidebar where you create and manage dashboards – no YAML and no manual Lovelace resources.

The interface is available in **English and Polish** – it follows the language of your Home Assistant profile and can be switched per device in the dashboard **Settings → Language / Język**.

---

## 📸 Screenshots

<p align="center"><a href="https://jaque66.github.io/aurora-demo/?lang=en"><img src="docs/aurora-one-en.gif" alt="Aurora One – Pulse, Studio and Material You themes and views" width="100%"></a></p>

| | | |
|---|---|---|
| <img src="docs/screens-en/pulse.jpg" alt="Pulse"><br>**Pulse** | <img src="docs/screens-en/studio.jpg" alt="Studio"><br>**Studio** | <img src="docs/screens-en/material-you.jpg" alt="Material You"><br>**Material You** |
| <img src="docs/screens-en/cameras.jpg" alt="Cameras"><br>**Cameras** – picture refreshed every second | <img src="docs/screens-en/lights.jpg" alt="Lights"><br>**Lights** – all lights grouped by room | <img src="docs/screens-en/people.jpg" alt="People"><br>**People** – map and presence |
| <img src="docs/screens-en/climate.jpg" alt="Climate"><br>**Climate** – temperature and humidity charts for every room | <img src="docs/screens-en/automations.jpg" alt="Automations"><br>**Automations** – search, run, turn on and off | <img src="docs/screens-en/kid.jpg" alt="Child’s screen"><br>**Child’s screen** – chores, points and lessons |

<sub>Screenshots of version 2.4 on made-up data – see the same in the <a href="https://jaque66.github.io/aurora-demo/?lang=en">demo</a>.</sub>

---

## ✨ Features

| | |
|---|---|
| 🎨 **Three themes** | **Pulse** – dark glass and aurora (color sets), **Studio** – light or dark cards, **Material You** – flat cards in the accent color (also from the HA theme). Plus **Winter**, **Christmas** and **Custom** – your accent, background and tile colors for light and dark mode, with automatic readability checks and export / import. Every device can have its own theme. **Background image**: every theme has its own set of built-in images, plus your own picture (from the device or from HA media, scaled down automatically), dimming, blur and tile opacity – set separately on each device, like the theme. |
| 🧩 **Tiles** | 30+ types: banner with live house, Home pulse or Home ribbon, clock, weather, rooms (single or all), lights, covers, thermostat, vacuum, air, energy, people, entity / button / slider, alarm, timers, media (now playing), camera, notifications, calendar, to-do list, gauge, graph, school, fuel prices, Aurora Guard, text, **animated logo**, **Home ribbon**, **light control** (brightness and color by swiping, light groups from 1.0.4), **climate & AC** (temperature by swiping, AC modes, from 1.0.4), **scenes & modes** (from 1.0.4), **room with your own entities**. Details in the table below. |
| 📐 **Free layout** | 48×32 grid on tablet and desktop, 8 columns on phone; a separate layout per device, copying layouts between devices. |
| ❓ **Why?** | press and hold a device (light, media player, thermostat, cover…) and its window shows what last turned it on or off: an automation, script, person, assistant or the device itself, plus earlier changes from 3 days (from the Home Assistant logbook) |
| ✏️ **Built-in editor** | **Edit** button (admins): live device preview, drag and resize, arrows, tile style (background, border, shadow, radius, content and header size, icons), tap and hold actions, visibility per user / entity state, undo. Every tile setting can differ per device. On tablets and phones editing happens directly on the dashboard (panel at the side or bottom), on desktop in a device frame – **In a frame / In place** switch in the header. *(2.0)* Every tile option without YAML; the panel warns about missing or non-existent entities. |
| 🗂️ **Templates & backups** *(from 1.0.4)* | save any tile as a **template** and insert it with one tap on every dashboard; every layout save creates a **backup** (last 10) – restore it, export it to a file or import it in the Aurora One panel. |
| 🪄 **Wizard** | pick a theme and HA areas – the wizard selects rooms, sensors, lights, devices and modules and builds a ready dashboard with a home screen and a screensaver. *(2.0)* Or **Ready right away** – rooms from all areas with one tap. |
| 👪 **Household** *(since 2.6)* | each Home Assistant account has its own views in the menu, dock and start page – everyone sets them in Settings → Mine; the right to change the layout without an administrator account; a “View as this person” preview |
| ⚙️ **Settings in the integration** *(2.0)* | home settings (rooms, sensors, modules) and card options are stored in the integration – one source for all devices, changes show up immediately on every screen, last 20 backups. Edit without YAML in **Settings → Home settings** (**Views** tab – choose which views appear in the menu and dock). Rooms linked to an HA area pick up new sensors and devices by themselves. Moving from 1.x: [docs/MIGRATION-2.0.md](docs/MIGRATION-2.0.md). |
| 🏠 **Rooms & views** | room view with a shared template (or an own layout for a chosen room) and ready views: Lights *(all lights grouped by room)*, Weather, School, Calendar, Climate, Air, Multimedia, Energy, Heating, Batteries, Server, Covers & gates, Tasks, Day history, Vacuum, Aurora Guard, and football (chosen leagues: European leagues, UEFA cups, national teams; Polish Ekstraklasa, I liga and Polish Cup with a free API-Football key), NBA basketball and Formula 1 in one **Sport** view – live matches, fixtures, results and tables, enabled in Home settings – each can be rebuilt from tiles, and chosen sections placed on the home screen. **People** – a map, whereabouts and device data (e.g. battery). **Cameras** – a camera grid with refreshed images and motion info, tap for the live view. The Weather view can use its own weather entity and warnings sensor. |
| 🧒 **Child dashboard** | a separate, simple screen created in the Aurora One panel (New dashboard → For a child): chores with points, lessons, homework, weather and room lights; three themes. A parent adds and confirms chores in the Tasks view. It is shown to chosen accounts and administrators – a convenient split, not a security barrier for Home Assistant |
| 🌧️ **Screensaver** | a separate `/wygaszacz` view made of tiles with a full-screen weather animation: rain and snow in depth layers, clouds, sun, stars and moon, fog, wind, hail, storm – following the weather entity you choose. |
| 🛠️ **System** *(since 2.6)* | for administrators: updates with release notes and a backup before installing, backups, repairs, failing integrations and the log, disk space, low batteries and offline devices, entity clean-up, a note which integration is waiting for a restart and a safe Home Assistant restart after a configuration check; can be protected with the Aurora Guard PIN. Other accounts get a read-only view. Issues that need attention show up in the bell and on the home screen. |
| 🌍 **Language** | English and Polish – automatically from the HA user profile, switchable in Settings on each device. |
| ⚡ **Lightweight** | only changed tiles are refreshed, animations run on the GPU (CSS) and are disabled with reduced motion or in lite mode, the card file is served compressed. |

---

## 📦 Installation

### Marketplace (recommended)

The Marketplace is built into Home Assistant and replaced HACS.

1. Click **Open in Marketplace** above – or in the Marketplace: **Add from link** tab, enter `https://github.com/jaque66/aurora-one`, type **Integration**, **Add** (adding a repository needs a GitHub connection – the Marketplace asks for it).
2. Open **Aurora One** and click **Install**.
3. **Restart Home Assistant.**
4. **Settings → Devices & services → Add integration → Aurora One** (or the **Add integration** button above).

### Manual

1. Download the latest [release](https://github.com/jaque66/aurora-one/releases) and copy `custom_components/aurora_one` into your HA config folder (`config/custom_components/aurora_one`).
2. Restart Home Assistant and add the **Aurora One** integration as above.

Older Home Assistant versions without the Marketplace: use HACS (**⋮ → Custom repositories**, same details, then **Download**).

> The card is loaded by the integration – **do not** add a Lovelace resource manually.

---

## 🚀 First run

1. Open **Aurora One** in the sidebar (visible to administrators).
2. Click **New dashboard** and enter a name, a URL (e.g. `aurora-home`), an icon and whether the dashboard should be in the sidebar and admin-only.
3. Choose how to start:
   - **Wizard** – pick a theme and HA areas; in the next steps you adjust rooms, home and modules, and at the end the wizard saves the dashboard,
   - **Free mode** – an empty grid and straight into the editor (the first working weather entity is set automatically),
   - **Copy** – a copy of an existing Aurora One dashboard together with its layout.
4. Done – the dashboard opens automatically. The Aurora One panel lists your dashboards with **Open**, **Edit**, **Copy**, **Backups** (from 1.0.4) and **Delete**.

<details>
<summary>Card in a regular dashboard (without the panel)</summary>

You can also add the **Aurora One** card to any dashboard, ideally in a **Panel** view:

```yaml
views:
  - title: Home
    path: home
    type: panel
    cards:
      - type: custom:aurora-one-card
```

Without configuration the card shows administrators a start screen with **Ready right away**, **Wizard** and **Free mode**. The add-card dialog shows a short instruction instead of a preview – save the card and leave edit mode.
</details>

---

## ✏️ Editing

- **Edit** in the dashboard bar (admins only) opens the editor: the chosen device preview (Phone / Tablet / Desktop) on the left, the tile panel and catalog on the right.
- The list at the top switches between the **home screen**, **rooms** (shared template or an own room layout), **ready views**, **custom views** and the **screensaver**.
- Tap a tile to select it; **tap again or press Esc** to deselect. Drag it, resize it with the handles or the arrows. The editor keeps the smallest readable size.
- Tile settings (Content, Style, Actions, Visibility) can be set **only for the edited device** or for all devices.
- **Save** stores the changes; **Discard changes** restores the state before editing, **Default** – the default layout.
- *(from 1.0.4)* **Save as template** (in the tile panel) keeps the tile with its content, style, actions and size; insert it from **Add tile → My templates** on any dashboard.
- *(from 1.0.4)* **Backups** – every layout save keeps a copy of the previous version (last 10). In **Aurora One → Backups** you restore a version, export the layout to a file or import it from a file.
- On the phone free space closes automatically (bigger tiles push the ones below down); on tablet and desktop use **Close gaps now**.

## 🌙 Screensaver

The wizard creates a `/wygaszacz` view (URL: `/<dashboard>/wygaszacz`). Set it as the screensaver in your kiosk app (e.g. Fully Kiosk Browser) or switch to it with an automation (e.g. *browser_mod*). Tapping the screen returns to the home view. Edit the screensaver layout in the editor (view list → **Screensaver**); there you also enable the **background weather animation** and choose its weather entity.

## 🔄 Updating

The Marketplace shows the new version (also in **Settings → Updates**) – install it and refresh the dashboard page. The version is shown in the editor and in the Aurora One panel. List of changes: [CHANGELOG.en.md](CHANGELOG.en.md).

**Do you need to restart Home Assistant?** The Marketplace asks for a restart after every integration update, even when only the card has changed. A restart is really needed only when the part running in HA has changed: the release notes say so, and since 2.6.0 so do the notifications and the **System** view (administrator). When Aurora One does not ask for a restart, you can ignore the Marketplace message – it disappears with the next restart.

**Test versions (beta)** – bigger changes first go to test releases (e.g. `1.0.4-beta.1`). To get them: Marketplace → **Aurora One** → **⋮ → Include pre-releases**. To go back to the stable version: **⋮ → Exclude pre-releases**, then **⋮ → Install another version** and pick the newest version without “beta” / “rc”.

**From 1.x to 2.0** – settings move into the integration automatically (the YAML stays as a copy). What changes and how to go back: [docs/MIGRATION-2.0.md](docs/MIGRATION-2.0.md).

## 🛠️ Troubleshooting

- **No changes after an update** – refresh the page (in the Companion app: pull down or *Refresh* in the menu). Check the version in the dashboard **Settings → About** or in the editor.
- **No Aurora One panel** – only administrators see it; check that the integration is added under *Devices & services*.
- **A tile says “Choose … in the editor”** – the tile has no entity yet; select it in the editor and pick one on the *Content* tab.

---

## 📏 Tiles – description and smallest readable size

<details>
<summary>Tile table</summary>

The editor does not let you shrink a tile below this size, and its *Content* tab shows the minimum in grid cells of the current device. Cells for typical screens: phone 390 px (8 columns), tablet 1280×800, desktop with content at 1280 px (48×32 grid).

Gallery of all tiles with pictures: [docs/tiles.md](docs/tiles.md).

| Tile | Description | Smallest (px) | Phone | Tablet | Desktop |
|---|---|---|---|---|---|
| Banner | Greeting with clock and date, weather with forecast and animation (any `weather.*` entity, optionally your own temperature and humidity sensor – from 1.0.4), live house / Home pulse / Home ribbon, light / dark switch. | 580×110 px (phone: full width) | 8×10 | 24×5 | 24×4 |
| Home pulse | Home health ring (issues, air, lights, comfort) with a percentage and the list of issues; tap for details. | 170×160 px | 4×7 | 8×8 | 8×6 |
| Home ribbon | Ring of intertwined threads in the colors of the home status with the health percentage, now and then turning into a status sign; issues and category icons on the right, on a small tile only the icons around the ribbon. | 120×120 px | 3×5 | 6×6 | 6×5 |
| Clock | Time and date, optionally with the current weather. | 140×80 px | 4×4 | 7×4 | 7×3 |
| Clock & live house | Clock with greeting next to the live house (windows = lights, smoke = heating). | 220×100 px | 5×4 | 10×5 | 10×4 |
| Weather | Weather from the chosen entity: condition, temperature, humidity, animation and hourly or daily forecast. | 150×80 px | 4×4 | 7×4 | 7×3 |
| Live house | Animated house showing the home state (lights in windows, heating, alarms). | 90×80 px | 3×4 | 5×4 | 5×3 |
| Alerts | Active home alarms and warnings; when all is well – “No alarms or warnings”. | 220×56 px | 5×3 | 10×3 | 10×3 |
| Text | Any text or Home Assistant template. | 120×50 px | 3×3 | 6×3 | 6×2 |
| Logo | Animated text (your own) – several animations, also for the screensaver. | 120×44 px | 3×3 | 6×3 | 6×2 |
| Room – tiled | Room with temperature, humidity, presence, lights, climate, media and covers (selectable); tap opens the room view. | 170×100 px | 4×4 | 8×5 | 8×4 |
| Room – classic | Room in a horizontal layout: icon, name with presence and lights, temperature on the right. | 190×80 px | 5×3 | 9×4 | 9×4 |
| Room – modern | Room in a vertical layout: icon and temperature at the top, name and state at the bottom. | 170×120 px | 4×5 | 8×6 | 8×5 |
| Room – custom | Only the room name and the entities you choose (suggested from the HA area) – each in its place: next to the name, large value, next to the large one or bottom row; a presence sensor shows as “someone home / empty”; optional free placement – drag the name, icon and entities around the tile and resize them, separately on phone, tablet and desktop (from 1.0.4). | 170×100 px | 4×4 | 8×5 | 8×4 |
| Room – status *(from 1.0.4)* | Small status tile: name with presence and room icon, 1–2 chosen values with units, icons of monitored devices (coloured = active, grey = not; chosen in the editor); tap opens the room window with controls or the full room view. | 140×100 px | 4×4 | 7×5 | 7×4 |
| Rooms (all) | All rooms in one grid that adapts to the tile width. | 300×130 px | 7×5 | 13×6 | 13×5 |
| Lights | List of lights with switches and a “Turn all off” button. | 240×170 px | 6×7 | 11×8 | 11×6 |
| Light control | One light: drag left / right to change brightness (or hue in color mode – icon at the end of the bar), tap to toggle, press and hold for a popup with brightness, white temperature, color and effects; for a light group the popup also lists every light of the group (from 1.0.4). | 120×60 px | 3×3 | 6×3 | 6×3 |
| Climate & AC *(from 1.0.4)* | Thermostat or air conditioner: drag left / right to change the target temperature (in auto mode the whole low–high range), tap to turn off / back on in the last mode, press and hold for a popup with −/+, modes (heat, cool, auto, dry, fan), presets, fan speed, swing and humidity. | 140×60 px | 4×3 | 7×3 | 7×3 |
| Scenes & modes *(from 1.0.4)* | Buttons for scenes, scripts and modes (e.g. Evening, Movie, Leaving home); the last activated scene or an enabled mode is highlighted, optional confirmation with a second tap. | 140×64 px | 4×3 | 7×4 | 7×3 |
| Room bar *(from 1.0.4)* | Scrollable bar of buttons with all rooms, the current room highlighted; tap switches the room view. Meant for the top of a room view; selected rooms can be hidden, icons optional. | 200×40 px | 5×3 | 9×3 | 9×2 |
| Room panel *(from 1.0.4)* | Room view sections in one style: header with temperature, humidity and a 24 h chart, lighting (main lamp with slider, other lights and scenes), blinds (position, buttons, 100/80/50%), sensors and status, thermostat, media (artwork, controls, volume, sources). Ready-made “Panel” template for the room view. | 280×70 px (thermostat) – 300×220 px (header) | 12×3 – 12×10 | 24×4 – 24×12 | 8×3 – 8×11 |
| Lights – grid *(from 1.0.4)* | Large light buttons (icon, name, brightness) lit in the light's color; tap toggles, hold opens the light popup. Custom names and order. | 150×110 px | 4×5 | 7×5 | 7×4 |
| Climate & AC – panel *(from 1.0.4)* | “Panel” look: room temperature, large target temperature with −/+, power button and mode buttons right on the tile. | 260×150 px | 6×6 | 12×7 | 12×5 |
| Covers & gates | Curtains, blinds and gates with open / close. | 200×120 px | 5×5 | 9×6 | 9×5 |
| Thermostat | Target and current temperature with +/− buttons. | 170×150 px | 4×6 | 8×7 | 8×5 |
| Vacuum | Robot vacuum state, battery and start / return to dock. | 220×76 px | 5×4 | 10×4 | 10×3 |
| Air | Air quality (PM2.5) and purifier control. | 200×110 px | 5×5 | 9×5 | 9×4 |
| Energy | Energy flow: PV production, home consumption, grid and battery; without those sensors – today's use of the devices from Home Assistant's Energy settings. | 200×120 px | 5×5 | 9×6 | 9×5 |
| People | Household members with presence (home / away). | 200×110 px | 5×5 | 9×5 | 9×4 |
| Entity | Any entity with its state; toggleable ones switch on tap. | 130×56 px | 4×3 | 6×3 | 6×3 |
| Button | Entity as a button (toggle, run a script or scene). | 130×56 px | 4×3 | 6×3 | 6×3 |
| Slider | Slider for a light, cover, volume, fan or number. | 160×64 px | 4×3 | 7×4 | 7×3 |
| Alarm | Alarm panel with arming and disarming. | 180×110 px | 5×5 | 8×5 | 8×4 |
| Timers | Active timers with the time left. | 180×90 px | 5×4 | 8×5 | 8×4 |
| Media | Player with artwork and controls; in automatic mode shows what is playing (also TVs and set-top boxes with a running app). | 220×76 px | 5×4 | 10×4 | 10×3 |
| Camera | Camera image every second, ▶ = live view in the tile. | 160×100 px | 4×4 | 7×5 | 7×4 |
| Notifications | Notifications and warnings in tabs (alarms, info, school, system…); from 1.0.4 some entries have a quick action (e.g. TV “Turn off”, “Pause”, “Dock”) and every entry can be snoozed for an hour. | 240×180 px | 6×7 | 11×8 | 11×6 |
| Calendar | Week with events from the chosen calendars (the same calendars in the Calendar view). | 250×170 px | 6×7 | 11×8 | 11×6 |
| To-do list | To-do list with check-off. | 180×120 px | 5×5 | 8×6 | 8×5 |
| Gauge | Entity value as a gauge. | 130×120 px | 4×5 | 6×6 | 6×5 |
| Graph | History graph of an entity. | 180×100 px | 5×4 | 8×5 | 8×4 |
| School | Timetable, grades and tests (eduVULCAN, Poland). | 240×150 px | 6×6 | 11×7 | 11×5 |
| Fuel prices | Fuel prices from sensors (today and change since yesterday). | 220×76 px | 5×4 | 10×4 | 10×3 |
| Search *(since 2.3)* | Opens the search for devices, rooms, views and scenes. A narrow tile shows only the magnifier; option: your own label. | 48×44 px | 2×2 | 3×3 | 3×3 |
| QR code | Any text as a QR code (web address, guest Wi-Fi, phone number) with an optional caption. The code is made on the device – the text is not sent anywhere. | 120×120 px | 4×6 | 6×5 | 5×5 |
| Weekly report | Key figures of the week with the change from the previous one: average temperature, energy, lights, laundry, PM2.5, low batteries. “More” opens the full report. | 220×240 px | 6×10 | 10×11 | 8×10 |
| Child points | The child’s points, number of chores and next lesson; tap opens the list in the Tasks view. A child = the HA to-do list `todo.zadania_<name>`. | 170×100 px | 4×5 | 8×5 | 6×4 |
| Right now | Chooses its content by itself: 1–4 tiles by time of day (morning, day, evening, night), presence (nobody home) and what is going on (alarm, timer, match, music, cleaning). A set can be pinned, and the automation can be turned off in the tile or on a device (Settings → Appearance). Options: what may appear, hours, number of tiles. | 250×190 px | 8×12 | 24×10 | 24×8 |
| Football | Live and upcoming matches from the leagues chosen in the Sport view (score, minute, crests); “More” opens the view. Option: number of matches. | 240×150 px | 6×7 | 12×8 | 12×6 |
| NBA basketball | Live NBA games (quarter and clock) and upcoming ones, with team records; “More” opens the view. Option: number of matches. | 240×150 px | 6×7 | 12×8 | 12×6 |
| Aurora Guard | Children's phones: presence, battery and app blocking. | 220×120 px | 5×5 | 10×6 | 10×5 |

</details>

<details>
<summary>View and room sections</summary>

Section tiles measure their content live: the minimum is the narrowest width without overflowing content and the content height at 75% scale (at most 260 px – longer lists scroll). When a tile is lower than its content, the content shrinks to 75%, then scrolls. Example values:

| View | Section | Min. px | Tablet | Desktop | Phone |
|---|---|---|---|---|---|
| Weather | Weather now | 220×260 | 10×12 | 10×9 | 5×10 |
| Weather | Next hours | 220×110 | 10×5 | 10×4 | 5×5 |
| Weather | Daily forecast | 220×139 | 10×7 | 10×5 | 5×6 |
| Weather | Sun | 220×100 | 10×5 | 10×4 | 5×4 |
| School | Student & tabs | 760×116 | 32×6 | 32×4 | 8×5 |
| School | Average & grades | 220×260 | 10×12 | 10×9 | 5×10 |
| School | Next lessons | 220×120 | 10×6 | 10×5 | 5×5 |
| School | Next test | 220×66 | 10×4 | 10×3 | 5×3 |
| Calendar | List / month | 220×138 | 10×7 | 10×5 | 5×6 |
| Calendar | Next event | 220×89 | 10×5 | 10×4 | 5×4 |
| Calendar | Events | 220×146 | 10×7 | 10×5 | 5×6 |
| Climate | Room (each room separately) | 220×106 | 10×5 | 10×4 | 5×5 |
| Air | Air quality | 220×216 | 10×10 | 10×7 | 5×9 |
| Air | Purifier | 220×134 | 10×6 | 10×5 | 5×6 |
| Air | PM2.5 · 24 h | 220×90 | 10×5 | 10×4 | 5×4 |
| Air | Filter | 220×71 | 10×4 | 10×3 | 5×3 |
| Multimedia | Device lock | 220×192 | 10×9 | 10×7 | 5×8 |
| Multimedia | On | 220×69 | 10×4 | 10×3 | 5×3 |
| Multimedia | Other | 220×260 | 10×12 | 10×9 | 5×10 |
| Multimedia | Home on TV | 220×260 | 10×12 | 10×9 | 5×10 |
| Multimedia | Radio | 220×56 | 10×3 | 10×3 | 5×3 |
| Energy | Animated energy flow, use and cost of devices | 220×177 | 10×8 | 10×6 | 5×7 |
| Heating | Thermostats | 220×84 | 10×4 | 10×3 | 5×4 |
| Batteries | Battery summary | 220×77 | 10×4 | 10×3 | 5×4 |
| Batteries | Battery list | 220×260 | 10×12 | 10×9 | 5×10 |
| Server | Server state (each separately) | 220×86 | 10×5 | 10×3 | 5×4 |
| Server | VMs & containers | 220×260 | 10×12 | 10×9 | 5×10 |
| Server | Disks | 220×260 | 10×12 | 10×9 | 5×10 |
| Covers & gates | Covers & gates | 220×84 | 10×4 | 10×3 | 5×4 |
| Tasks | Lists (tabs) | 760×40 | 32×3 | 32×2 | 8×2 |
| Tasks | Progress | 220×83 | 10×4 | 10×3 | 5×4 |
| Tasks | Tasks | 220×69 | 10×4 | 10×3 | 5×3 |
| Day history | Day history | 220×260 | 10×12 | 10×9 | 5×10 |
| Formula 1 | Tabs | 220×77 | 10×4 | 10×3 | 5×4 |
| Formula 1 | Next race | 220×161 | 10×8 | 10×6 | 5×7 |
| Formula 1 | Driver standings | 220×195 | 10×9 | 10×7 | 5×8 |
| Formula 1 | Team standings | 220×253 | 10×11 | 10×9 | 5×10 |
| Formula 1 | Last race | 220×260 | 10×12 | 10×9 | 5×10 |
| Vacuum | Controls | 220×111 | 10×6 | 10×4 | 5×5 |
| Vacuum | Camera | 220×103 | 10×5 | 10×4 | 5×5 |
| Vacuum | Cleaning mode | 220×178 | 10×8 | 10×6 | 5×7 |
| Vacuum | Suction power | 220×148 | 10×7 | 10×5 | 5×6 |
| Vacuum | Water amount | 220×148 | 10×7 | 10×5 | 5×6 |
| Vacuum | Number of passes | 220×148 | 10×7 | 10×5 | 5×6 |
| Vacuum | Room cleaning | 220×260 | 10×12 | 10×9 | 5×10 |
| Vacuum | Consumables | 220×209 | 10×10 | 10×7 | 5×8 |
| Aurora Guard | Children's phones | 220×142 | 10×7 | 10×5 | 5×6 |
| Room (room tiles) | Room state | 220×101 | 10×5 | 10×4 | 5×5 |
| Room (room tiles) | Thermostat | (no data in the test) | – | – | – |
| Room (room tiles) | Automations | 220×117 | 10×6 | 10×4 | 5×5 |
| Room (room tiles) | Room panel | 220×103 | 10×5 | 10×4 | 5×5 |
| Room (room tiles) | Devices | 220×215 | 10×10 | 10×7 | 5×9 |
| Room (room tiles) | Covers & gates | (no data in the test) | – | – | – |
| Room (room tiles) | Washing machine | (no data in the test) | – | – | – |
| Room (room tiles) | Multimedia | 220×105 | 10×5 | 10×4 | 5×5 |
| Room (room tiles) | Energy | (no data in the test) | – | – | – |
| Room (room tiles) | Temperature · 24 h | 220×90 | 10×5 | 10×4 | 5×4 |
| Room (room tiles) | Humidity · 24 h | 220×90 | 10×5 | 10×4 | 5×4 |

</details>

---

<p align="center"><sub>Aurora One · <a href="LICENSE">MIT</a> license · icon list: Material Design Icons (Apache 2.0) · English and Polish interface · issues and ideas: <a href="https://github.com/jaque66/aurora-one/issues">Issues</a></sub></p>

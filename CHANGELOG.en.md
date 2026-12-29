# Changelog

[🇵🇱 Polski](CHANGELOG.md) · 🇬🇧 English

Stable releases of Aurora One since 2.0.0, each including the changes from its test versions. Test versions (`-beta.N`, `-rc.N`) and older releases are described in the [Polish changelog](CHANGELOG.md). Version numbers since 2.1: a fix raises the third digit (2.1.1), new features raise the second one (2.2).

**About restarts:** after every update the Marketplace says that a Home Assistant restart is required, even when only the card has changed. Each entry below says whether a restart is really needed. Since 2.2.0 Aurora One also shows it to administrators in **System health → Overview**.

## 2.3.0 (2026-12-29)

**Home Assistant restart:** not needed when updating from 2.2.0 or newer – refresh the page; you can ignore the Marketplace message. Needed when updating from an older version.

- **New: search.** Type “lamp kitchen”, “blinds” or “weather” and open the device, room, view or scene right away. It searches by name, room and type and tolerates small typos. Open it from the “More” menu, with the magnifier in a view's header, or with the “/” key on a computer.
- **New “Search” tile** and a “Search” icon for the dock. The icon is off by default; turn it on in the editor, in the dock settings, separately for the phone and for the tablet / computer.
- Lights, sockets and fans can be switched straight from the results, and scenes can be run. Locks, gates and covers work only from their own windows.
- **Energy shows devices.** The Energy view and tile take the list from Home Assistant's Energy settings (individual devices): use today, over 7 days and this month, plus the current power. It also works without a whole-home meter; the view is then under “More”, and its dock icon can be turned on in the editor.
- **Electricity cost.** Once you enter the price of 1 kWh (Home settings → Energy), the Energy view and tile also show the cost, in total and per device, in the Home Assistant currency.
- **Animated energy flow.** Homes with solar panels, a battery or a power meter get a new diagram in the Energy view: moving dots show the direction, and their speed shows the power between the panels, grid, battery, home and the four devices with the highest use. The ring around the home shows where the electricity comes from. On a tablet and computer the diagram runs horizontally, on a phone vertically. Power sensors come from Home Assistant's Energy settings or from the new Home settings → Energy tab.
- **Settings in categories.** Cards are grouped into Home, Appearance, This device and Information, and on a tablet and computer they stand in columns without empty gaps. If you saved your own layout of this view, it stays unchanged.
- Administrators also find scripts, automations and Home settings tabs in the search. Accounts without editing rights do not see device locks (such as a TV lock) or Aurora Guard entities.

## 2.2.1 (2026-12-28)

**Home Assistant restart:** not needed when updating from 2.2.0 – refresh the page; you can ignore the Marketplace message. Needed when updating from an older version.

- Voice assistant: the Voice Satellite background no longer stays on the screen after you pick the assistant or stop a conversation.
- Phone: during a conversation with the assistant, a bar above the bottom menu shows its state (listening, thinking, answering) and a **“Stop”** button; in the “Assistant” view the microphone button stops the conversation. The message field is no longer hidden behind the bottom menu.
- The voice assistant uses the satellite selected in the given browser, so each phone controls its own.
- System health: the “Finish the Aurora One update” message no longer appears without a reason while Home Assistant is still starting, and after a restart it disappears by itself, also on the screensaver.
- Notifications: the next calendar event appears only within 7 days of its date. Before, it could be a distant one (up to 3 months away), and a label with just the weekday suggested the coming week. Later events are in the “Calendar” view.

## 2.2.0 (2026-12-28)

**Home Assistant restart:** needed (also when updating from 2.2.0-beta.2) – this version changes the part that runs in Home Assistant.

New features:

- **“Right now” tile** – a dashboard that changes by itself. It shows 1 to 4 regular tiles chosen by the time of day (morning, day, evening, night), presence (a separate set when nobody is home) and what is going on: an alarm, a timer, a live match, music, cleaning. It changes calmly – at most every 5 minutes within the same part of the day and never right after a touch; only an alarm appears at once. You can turn the automatic selection off in the tile or on a single device, and pin the current set. The editor lets you choose what may appear, the hours, the number of tiles, a camera and a to-do list.
- **“Lights” view** – all lights grouped by room, then by the remaining Home Assistant areas. Tap to switch, hold for brightness and color. “Turn off” works for a room or the whole home. “Edit view” (administrator) lets you hide a light, change its name, icon, room and order, or add a switch.
- **“People” view** – people from Home Assistant on a map, with a card for each person: where they are and since when, distance from home, position accuracy, and their devices with battery level, charging and other data they share. Choose the people in Home settings → Other.
- **“Sport” view** – football, NBA basketball and Formula 1 in one view with a switch. Tiles and old shortcuts open the right sport straight away; turn sports on in Home settings → Views.
- **“Why?”** – a device window shows what last turned the device on or off: an automation (with its name and trigger), a script, a person, the voice assistant, another device or the device itself, plus a list of earlier changes from 3 days. It also works for media devices. The data comes from the Home Assistant logbook.
- **Weekly report** – a view and a tile: room temperature and humidity, PM2.5, lights that were on the longest, laundry, grid energy (when the Energy panel is set up) and low batteries, compared with the previous week.
- **Dashboard for a child** – Aurora One panel → New dashboard → “For a child”: a separate, simple screen with chores and points, the timetable, homework and tests, the weather and the lights in the child's room. Three themes: Unicorn, Cars and Gaming. Only the selected accounts and administrators can see it.
- **Points for chores** – the child reports a chore, a parent confirms it in the Tasks view, and the points are added. A parent changes the value of a chore by tapping it (1, 2, 3, 5 or 10). The “Child points” tile opens the child's list. It works with lists named `todo.zadania_<name>`.
- **“QR code” tile** – any text as a QR code: a web address, guest Wi-Fi, a phone number. The code is created on the device and the text is not sent anywhere.
- **Your own “Lights” menu in the dock** – Home settings → Lights menu: choose the lights, their order, names and icons, without affecting rooms and tiles.
- **Saved radio stations** – the player window of a radio from the Frontier Silicon integration lists the stations stored in the radio. Choosing a station turns the radio on.
- **Aurora Guard: app schedule** – in “Time limits” every app can have its own setting for each day of the week: a number of minutes, no limit or “not available”. Requires Aurora Guard 2.12 on the phone and the new template in Home Assistant.
- **Restart information** – after an update Aurora One checks what has changed and tells administrators, in notifications and in “System health”, whether refreshing the page is enough or a Home Assistant restart is needed.

Improvements and fixes:

- **Faster on slower tablets**: a change of one sensor replaces only its own tile (before, often all of them), drawing the home screen takes about 4 times less time, and an open view and the home screen under it are not redrawn needlessly.
- Assistant on a tablet with the Kiosk Satellite app: the Assistant view, microphone, stopping a conversation, mute and pipeline selection use the assistant built into the app.
- Vacuum: starting a cleaning asks for confirmation, as with locks and gates. Resuming after a pause and cleaning the selected rooms work without asking. You can turn this off in the editor.
- “Right now” and **Household**: a person counts as home also when a smaller zone lies inside the home zone.
- Phone dock: smaller selection circles that no longer overlap; the touch area is unchanged.
- Media: an Android TV box that reports only its remote service is described as “on”; a TCL TV on HDMI or antenna shows “TV / HDMI”. When a device reports no title, the Media tile shows the device name with its state or app below. A long device name no longer runs under the buttons on a narrow, low tile.

## 2.1.0 (2026-12-25)

**Home Assistant restart:** needed.

New features:

- **Background image** (Settings → Appearance → Background, in all themes): ready-made sets for every theme or your own image – uploaded from a phone or computer, or picked from Home Assistant Media. Sliders for dimming, blur and tile opacity, plus image position. The background is stored on the device, separately for each theme; uploaded images go to a shared gallery (uploading and deleting – administrator).
- **Football and NBA basketball** – views with live matches, upcoming fixtures, recent results and tables, tiles for both, and optional tabs in Notifications. The major European leagues and cups and national teams work without any setup (ESPN data). The Polish leagues and cup need a free API-Football key entered by an administrator.
- **Home settings → Views** – a list of all views with switches. A view you turn off disappears from the menu and the dock on all devices; tiles that open it keep working.

Improvements and fixes:

- After saving settings, an open dashboard no longer counts every tap twice (a light turned on and off again at once).
- Football and NBA: when the results source does not respond, the last known matches and tables stay, with the time they come from.
- When Home Assistant has not been restarted after an update, administrators see “Finish the Aurora One update” in System health and in notifications.
- Your own background no longer disappears after saving Home settings and returning to the home screen.
- Views on phones and tablets with the dock at the bottom scroll all the way down under the dock.
- The menu in a view's header opens every time, also after the view has been redrawn.
- Home settings: a cleared number field returns to its default instead of saving 0; “important” for watched devices is a switch; players matched from the area are shown for a room.
- A room thermostat chosen in Home settings is also visible on the tile and in the room window.
- The integration version in Home Assistant now matches the release number.

## 2.0.0.2 (2026-12-23)

- Home settings → Climate and air: temperature and humidity sensors are shown correctly. The editor read the pairs in reverse order, and saving that tab could swap them and turn off the climate alerts.

## 2.0.0.1 (2026-12-23)

- The **Home settings** button (for administrators) is back at the top of Settings. In 2.0.0 it did not appear in any theme.

## 2.0.0 (2026-12-23)

**Home Assistant restart:** needed. Moving from 1.x happens automatically; details and how to go back: [docs/MIGRATION-2.0.md](docs/MIGRATION-2.0.md).

- **Settings in the integration** – the home settings of every dashboard (rooms, sensors, modules) and the card options are stored in the Aurora One integration: one source for all devices, with changes visible at once and the last 20 copies kept.
- **Editing without YAML** – Home settings (administrator) with entity pickers, a full JSON view and copies; the integration's Configure option; “Clean up YAML” removes the moved fields from the dashboard after making a copy.
- **Start from Home Assistant areas** – “Ready right away” creates rooms from your areas with one tap. A room linked to an area picks up its sensors, thermostat, devices and players by itself; fields set by hand take precedence.
- **System health** (administrator) – backup, repairs, integrations that failed to start, pending updates, disk space, low batteries and devices offline for more than 24 hours. Matters that need attention also appear in notifications.
- **Custom theme** – your own accent, background and tile color for light and dark mode, with matching text colors and a contrast preview; export and import.
- **Climate view** – the 24-hour chart of each room switches between temperature and humidity.
- **Editor** – editing directly on the dashboard on touch screens, your own icon for every entity in the room, lights and scenes tiles, and warnings about missing or wrong entities.
- **Light mode** – more readable icons, accents and state colors.
- **English translation** – about 200 missing texts added.
- **Performance** – the home screen on a tablet draws 30–37% faster, and it starts without waiting for Home Assistant.
- Installation and updates through the Marketplace built into Home Assistant.

## Older versions

See the [Polish changelog](CHANGELOG.md).

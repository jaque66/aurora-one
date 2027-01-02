# Changelog

[🇵🇱 Polski](CHANGELOG.md) · 🇬🇧 English

Stable releases of Aurora One since 2.0.0, each including the changes from its test versions. Test versions (`-beta.N`, `-rc.N`) and older releases are described in the [Polish changelog](CHANGELOG.md). Version numbers since 2.1: a fix raises the third digit (2.1.1), new features raise the second one (2.2).

**About restarts:** after every update the Marketplace says that a Home Assistant restart is required, even when only the card has changed. Each entry below says whether a restart is really needed. Since 2.2.0 Aurora One also shows it to administrators in **System** (before 2.6: System health).

## 2.7.0 (2027-01-02)

**Home Assistant restart:** not needed when updating from 2.6.x – only the card has changed, refreshing the page is enough. Needed when updating from an older version.

- **Choosing an icon:** instead of typing a name there is a drop-down menu with previews, with all Home Assistant icons (over 7000) and the icon sets added to Home Assistant. It works for rooms, lights, device entities, the lights menu, the tile and view editor and when creating a dashboard.
- **People view:** opens faster. The list of people appears at once and the map uses Home Assistant's light mode. The map in Aurora Guard works the same way.
- **White light temperature:** some Zigbee bulbs report an impossible range (1000–40000 K), so “neutral” and “cool” sent a value the bulb did not accept and the tile kept the old colour. The usual 2000–6500 K range is used in that case, and “neutral” is 4000 K.
- **Electricity billing period:** in Home settings → Energy, below the price, you can enter the start and end of the period from your bill and turn on monthly repeating. The Energy view then shows the usage and cost of the devices in that period and which day of it is today.
- **Aurora Guard in light mode:** the lock schedule label (on) is readable (dark green) and the digit buttons in the parent code window have visible borders. You can also see what is selected: the location reporting interval, the reward for a task, the daily limit and night mode. The time fields in the Lock schedule and the app search have borders.
- **New room drawings on the top banner:** gym, boiler room, laundry, dining room, wardrobe, pantry and cellar, attic, stairs, workshop, home cinema, terrace and balcony, pool, toilet. An unknown kind of room gets a drawing of a plain room instead of a hallway.
- **Your own views:** the banner drawing is chosen by the name or icon of the view.
- **Settings → Appearance → Background:** bigger sliders for dimming, blur and tile opacity, with a clear fill and a comfortable handle; scrolling the page with a finger does not move them by accident. In power-saving mode the opacity slider starts at 92%, because that is the lowest opacity there.
- **Your own wallpaper:** the message about restarting Home Assistant appears only when a restart is really needed. A short loss of connection does not trigger it.

## 2.6.1 (2027-01-01)

**Home Assistant restart:** not needed when updating from 2.6.0 – only the card has changed, refreshing the page is enough. Needed when updating from an older version.

- **Settings → Mine:** saving your own dock, start page and list of views works, and so does going back to the shared settings (“Default”, “Back to the shared one”). In 2.6.0 the Save button did not save anything.
- **English version:** the missing translations in System → Clean-up added.
- **Home pulse:** the open window no longer flickers – only the row whose value has changed is refreshed.
- **Dock:** the icon of the open view is highlighted also when the view (e.g. Weather) is built from tiles in the editor.

## 2.6.0 (2027-01-01)

**Home Assistant restart:** needed – this version also changes the integration part.

**System**

- **The System view** replaces System health. In one place: updates with release notes, progress and a backup before installing (on by default), skipping a version, backups with “Create now”, repairs, failing integrations, the log, processor, memory and disk, low batteries, offline devices and entity clean-up. Notifications and old shortcuts open System. Restoring backups, add-ons and restarting the whole computer stay in Home Assistant.
- **Restart needed:** after an integration is installed, updated or removed through the Marketplace (or by hand), Aurora One tells the administrator that Home Assistant has to be restarted and which integration is waiting for it – in the notifications and in the System view.
- **Safe Home Assistant restart:** the configuration is checked first, and the restart does not happen when there is an error or a backup or update is running. The waiting screen disappears by itself once the home is back.
- **Permissions:** only an administrator can run updates, backups, restarts and clean-up; other accounts see a read-only view of updates, batteries and devices. On devices that ask for a code in Aurora Guard, the same code protects the administrator actions in System.

**Household and Settings**

- **Household** (Settings → Household): each Home Assistant account can have its own list of views in the menu, its own dock and start page (a view or a room). A person without changes sees the shared dashboard. Hiding a view tidies up the menu and does not replace Home Assistant permissions.
- **The right to change the layout** for a chosen person without an administrator account. The integration checks it and the previous layout is kept as a backup. At first only administrators have it.
- **View as this person:** the administrator sees the dashboard the way the chosen person does. The bar at the top ends the preview.
- **Settings matched to the account:** a list of sections on the left and one open section – Mine, Look, This device, Information, and for administrators also Home settings and Household. Home settings are no longer a separate view, and the climate alarm thresholds are there in the “Climate and air” tab. The Save and Cancel buttons are below the list of sections.
- **Mine:** everyone chooses their own start page, dock and views in the menu. Views hidden by the administrator cannot be brought back.
- **Shared screen** (Household → account): on the account of a wall tablet, Settings show only the look, this device and information.

**Appearance**

- **View drawings in the Material You theme** (also in an own theme based on it): flat, without glow and waves, in shades of the chosen accent, in light and dark mode.
- **Winter theme:** a snowflake button in the banner and in Settings (Look) turns the falling snow and the snowdrifts on and off. It replaces the Light / dark choice, which this theme does not support.
- **Christmas theme:** Settings no longer show the Light / dark choice, which this theme does not support.
- **Screensaver in the Winter and Christmas themes:** the theme's snow no longer falls there, you see the real weather.
- **Tabs in views** (School, Tasks, Calendar, TV guide, Sport, People, System, Energy, Automations, Devices): the selected one is marked the same way as in Settings.

**Fixes**

- **People and Settings:** on a tablet and computer only the list on the right scrolls, while the picture and the map or the list of sections stay in place.
- **Open views on a tablet:** the content no longer disappears after several changes in a row, and views with an animated background run more smoothly.
- **Room and Multimedia drawing:** the notes also blink for TVs and set-top boxes that only report the “on” state.

## 2.4.1 (2026-12-31)

**Home Assistant restart:** not needed – only the card has changed, refreshing the page is enough (the Marketplace will still ask for a restart).

- **Covers and gates view:** the “Open all” and “Close all” labels fit inside their buttons.
- **English version:** missing translations added in the Energy view (daily summary), Weather (days of the week) and rooms (blinds, thermostat, sensors, windows and doors), plus several dozen others.
- **Interactive demo.** The README links to a full-screen demo: the same dashboard in your browser, with a made-up home, in Polish and English.
- **New pictures in the README and the tile gallery** – from version 2.4: themes, cameras, energy, people, radio and the child's screen; the English description has its own pictures.

## 2.4.0 (2026-12-31)

**Home Assistant restart:** needed – this version also changes the integration part.

- **Interface size.** Settings → This device: scale the whole dashboard from 70% to 150% (tiles, views, windows and dock), separately for each device, including phones.
- **Windows for all devices.** Tapping a device opens an Aurora window with full controls, without going to the Home Assistant window: thermostat and air conditioning (mode, preset, fan, swing, temperature range), fan, humidifier, water heater, covers with slats, valves, locks and alarm with a code, vacuum, lawn mower, siren, selects, numbers, texts, dates and times, timers, counters, updates, automations, scripts and cameras with live view. The light window also has effects.
- **Room photos.** Your own photo at the top of a room view, from the edge of the screen, under the header. It darkens when the lights go off, and brightens and warms up when they are on. A short line on the photo shows presence and lights (and the temperature if the view does not show it). Separate day and night photos, switched at sunrise and sunset; without a night photo the day one is shown dimmed. Upload photos in Home settings → Rooms → the room. Rooms without a photo look as before.
- **View graphics.** The same kind of photo can be set at the top of any other view (Weather, Lights, Energy, each sport, your own views…), separately for day and night: Home settings → Views → Image. In the Lights view the picture reacts to the lights of the whole home. In the Radio view on a tablet and computer the graphic and the player stay in place and only the station list scrolls (needs a radio integration newer than 1.2.0). Views without a graphic look as before.
- **Line drawings.** Ready-made Aurora graphics at the top of all views and rooms, with no photos to upload: glowing lines in aurora colours, a separate drawing for each view, and for a room one matched to its icon or name. The colours follow the light and dark theme, and the drawing dims slightly at night. The drawings show the state of your home: lamps glow when lights are on, radio and media move when something is playing, Weather shows the current weather, People – who is home, Batteries – the level of the weakest one, Calendar – today's date, plus heating, vacuum, curtains, air purifier, chores, the Aurora Guard lock and the assistant. In a room the lamp glows, and notes mean something is playing. Your own photo takes priority. Switch: Home settings → Views → Line drawings.
- **The graphic at the top of a view stays in place when everything fits on the screen** (tablet and computer): the content adapts to the space below it, so room views, Assistant, Batteries, Media and other short views do not scroll. In longer views the graphic slides up with the content.
- **Cameras view.** All cameras in one place: a grid with images refreshed every second; tap one for a large live view with full screen. A camera with a motion sensor shows “motion” or the time of the last one. One camera plays live at a time and stops after 5 minutes or when you leave the view; a vacuum's camera starts only on demand. Choose and order cameras in Home settings → Other. The view appears in the menu when Home Assistant has a camera.
- **Camera tile:** an image every second (previously every 20 seconds) and a ▶ button that starts the live view in the tile itself. In the editor you can set “always live”. A tile off the screen or covered by a view downloads nothing.
- **Image gallery:** room and view photos no longer appear in the dashboard background picker and cannot be deleted there by accident. The gallery holds up to 150 images (previously 40).
- **Room photo as a tile background.** The Room and Rooms (all) tiles can have the room photo as a background, subtle or strong (editor → Content, off by default). It also reacts to the lights and the time of day.
- **Views fill the screen better** (tablet and computer): cards stand in columns without empty gaps. Climate has two equal charts side by side, and batteries, day history, automations and devices have two columns.
- **History in the device window** (also for lights, thermostats and players, and in long-press pop-ups): a chart for numbers, and for states (e.g. door, motion, light) a timeline with the total time; 24 hours or 7 days.
- **Automation creator.** Automations view → “New” (administrator): “When…”, “Only if…” and “Do…” built from a list of devices, household members, times, sunrise and sunset, and phone notifications. The whole sentence is shown at the bottom, and Home Assistant checks it before saving. The creator changes and deletes only automations made in Aurora; others open in the Home Assistant editor.
- The automation window (tap its name) shows the description and recent runs with their result, e.g. “conditions not met”.
- **“Devices” view** (administrator): a list by room with search and the filters “No room” and “Not responding”; change a device's name and room, and the names, icons and visibility of its entities.
- **Notifications → “System” tab** (administrator): required restart or refresh, Home Assistant repairs and integrations with errors, each listed separately with a link to the right settings page. The tab can be turned off in the tile settings.
- **Message to a room panel:** the tile and window show the panel's name and whether it is connected. In the editor you can choose which panel the tile sends messages to.
- New Home Assistant action `aurora_one.kids_award`: an automation can award points for a chore, e.g. after a button in a notification is pressed.
- **School (eduVULCAN 0.7):** days off in the timetable are separate entries with a date range instead of all-day lessons; cancelled, moved, extra and changed lessons have coloured labels; Attendance shows the text of notes; when the register does not provide a mailbox, the reason is shown instead of “0 unread”.
- **“Transition animations” switch** (Settings → This device) turns off the animations of opening and closing views, windows and menus.
- The Assistant view shows the name of the selected pipeline next to the status.
- Editor: a “Back to tiles” button in the dock settings.
- The “Motion: detected / none” label in the room sensors tile opens the motion sensor window.
- Disarming the alarm without a code, opening a valve, starting a lawn mower and installing an update require confirmation.
- **Radio:** a station is also recognised correctly when its stream address ends with a generic word (e.g. “stream”), and the drop-down lists of the radio card look like the Aurora menu.
- Fix: the “More” menu in the dock also opens over an open view (e.g. Lights, People, Sport, Energy). On a tablet and computer it has three columns and no longer goes past the top of the screen.
- Fix: scrolling with a finger on a phone or tablet no longer changes lights or temperature by accident. Sliders react only to a clear sideways move or a short tap, and stopping a moving list with a finger does not press anything.
- Fix: the window of a button or scene that nobody has used yet has a “Run” button. Passwords in text fields are not shown.
- Fix: windows on large monitors no longer exceed the height of the screen.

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

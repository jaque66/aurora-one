# Moving from Aurora One 1.x to 2.0

🇵🇱 [Wersja polska](MIGRACJA-2.0.md)

Updating from 1.x needs no manual steps. This page describes what changes in 2.0, what happens to your settings and how to go back to 1.x.

## Before updating

1. Make a Home Assistant backup (Settings → System → Backups).
2. Optional: in the **Aurora One** panel (Home Assistant sidebar) choose **Backups → Export to file** next to the dashboard.

## Updating

1. Marketplace (on older HA – HACS) → **Aurora One** → install version 2.0.
2. **Restart Home Assistant** – 2.0 changes the integration (new settings storage).
3. Open the Aurora One dashboard with an **administrator** account.

The first time an administrator opens the dashboard, the home settings from the card YAML (rooms, sensors, washing machine, alarm, locks, Guard, fuel, energy…) and the card options are moved into the integration. A message shows how many rooms were moved. **The dashboard YAML is left unchanged** – it stays as a copy.

Without a Home Assistant restart the card keeps working with the YAML settings (as in 1.x); the move happens after the restart.

## What changes

| Area | 1.x | 2.0 |
|---|---|---|
| Home settings | card YAML, separately in each dashboard | Aurora One integration – one source for all devices, changes show up immediately on every screen, last 20 backups |
| Editing home settings | YAML or the wizard | **Settings → Home settings** (no YAML) or Devices & services → Aurora One → **Configure** |
| Rooms | entered by hand | can be linked to a Home Assistant area – sensors and devices are picked automatically |
| New dashboard | wizard | wizard or **Ready right away** (rooms from all areas with one tap) |
| Editor | device frame preview | on tablets and phones editing directly on the dashboard ("In a frame" / "In place" switch), all tile options without YAML |
| Themes | Pulse, Studio, Material You, Winter, Christmas | the same + a **Custom** theme (own light and dark colours, contrast check) |
| Entity clean-up | list of entities to tidy up | **System health** (administrator): backups, repairs, failing integrations, updates, disk, batteries, offline devices |

Nothing is removed: all tiles, views and layouts from 1.x work in 2.0 unchanged.

## Cleaning up after the move (optional)

When everything works, you can use **Clean up YAML** in **Settings → Home settings**. It removes the moved fields from the Aurora One cards in the dashboard YAML (only `type` stays). A copy of the whole dashboard configuration is saved first; other cards are not touched.

Do not clear the YAML if you want to keep an easy way back to 1.x (see below).

## Going back to 1.x

1. If you use the **Custom** theme, switch to Studio, Pulse or Material You (1.x does not know it).
2. Marketplace → **Aurora One** → **⋮ → Install another version** → choose the latest 1.x version (in HACS: **⋮ → Redownload**).
3. Restart Home Assistant.

Version 1.x reads the home settings from the card YAML, i.e. as they were when they were moved to 2.0. Home settings changed in 2.0 do not reach 1.x – if needed, copy them from **Configure** in the integration into the card YAML.

If the YAML was cleared (**Clean up YAML**), restore the dashboard configuration from the copy that operation saved, or from a Home Assistant backup.

The tile layout is shared by both versions. Options added in 2.0 (e.g. custom entity icons, the Custom theme) are ignored by 1.x.

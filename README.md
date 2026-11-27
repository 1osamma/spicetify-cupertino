# Cupertino

An Apple Music–inspired theme for [Spicetify](https://spicetify.app): the
player moves into the top bar as a compact "LCD", the sidebar runs the full
height of the window with real navigation, and pages get large rounded
artwork, bold titles and a charcoal + pink palette.

![Cupertino: Home](screenshots/home.png)

| Album | Playlist |
|---|---|
| ![Album](screenshots/album.png) | ![Playlist](screenshots/playlist.png) |
| **Artist** | **Browse** |
| ![Artist](screenshots/artist.png) | ![Browse](screenshots/browse.png) |

Smaller windows move the player to a bottom bar, keeping every control:

![Compact window](screenshots/compact.png)

## Features

- **Top-bar player**: shuffle / previous / play / next / repeat on the left; an
  LCD with artwork, title, artist, times and a thin progress line; volume,
  lyrics, queue, devices and buttons from other extensions on the right.
- **Sidebar**: search at the top, then Home, Browse and your custom apps
  (e.g. Marketplace), then Your Library. The current page is highlighted.
- **Flat, flush layout**: panels meet at hairline separators instead of
  floating cards; no coloured header washes.
- **Pages**: large "Home" title, bold section titles with a ›, artwork that
  grows with the window (up to 8 per row on a 2560px screen), Apple-style
  album / playlist headers with a pink **Play** button, quiet track lists,
  translucent menus.
- **Responsive**: the player measures its own space. When room runs short
  the volume slider opens from its icon, then the whole player moves to a
  bottom bar. The collapsed (72px) sidebar shows icons only.
- **Windows-aware**: leaves room for Spotify's native "…" menu and lines the
  64px bar up with the minimise / maximise / close buttons. Empty bar space
  still drags the window.
- **Fonts**: SF Pro when installed, otherwise Segoe UI Variable (Windows 11);
  Arabic, Hebrew and Thai keep Spotify's own fonts.

## Requirements

- Spotify desktop for Windows, macOS or Linux, with
  [Spicetify](https://spicetify.app/docs/getting-started) 2.40 or newer.
- Built and tested on **Spotify 1.3.10.2586** with **Spicetify 2.46.7**
  (Windows 11, 2560×1440). Spotify updates can rename interface classes;
  if something looks off after an update, see *Troubleshooting*.

## Install

### Option 1: Marketplace

1. Open **Marketplace** in Spotify → **Themes** → search **Cupertino**.
2. Click **Install**.

Marketplace applies its themes while Spicetify's `current_theme` is set to
`marketplace` (the default after installing Marketplace).

### Option 2: install script (Windows)

```powershell
git clone https://github.com/1osamma/spicetify-cupertino
cd spicetify-cupertino
powershell -ExecutionPolicy Bypass -File .\scripts\install.ps1
```

The script backs up your Spicetify config to
`Documents\Spicetify-Backups\before-Cupertino-<date-time>`, copies the theme
into Spicetify's `Themes\Cupertino` folder, selects it and runs
`spicetify apply`. It doesn't touch other themes, Marketplace or extensions.

### Option 3: manual

1. Copy the `Cupertino` folder into your Spicetify `Themes` folder. Run
   `spicetify path userdata` to find it; on Windows it is
   `%APPDATA%\spicetify\Themes`.
2. Select it and apply:

```powershell
spicetify config current_theme Cupertino color_scheme Dark inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

## Switching themes

Select Cupertino:

```powershell
spicetify config current_theme Cupertino color_scheme Dark
spicetify apply
```

Switch back to Marketplace themes:

```powershell
spicetify config current_theme marketplace color_scheme '""'
spicetify apply
```

Switch to any other local theme with
`spicetify config current_theme <ThemeName> color_scheme <Scheme>`, then
`spicetify apply`.

**With Marketplace:** Marketplace keeps one theme installed at a time. To
switch, open **Marketplace → Themes**, find the other theme and click
**Install**, then **Reload now**. To come back, install Cupertino the same
way. Marketplace resets a theme's colour scheme to its first one when you
reinstall it, so re-pick your scheme from the menu next to the search box.

You can keep both a local copy and the Marketplace copy. Only one loads at a
time: the local one when `current_theme` is `Cupertino`, the Marketplace one
when it is `marketplace`.

Cupertino's script (`theme.js`) only runs while Cupertino's CSS is loaded.
If you switch themes without a restart, it removes everything it added:
sidebar links, classes and the search placeholder.

## Rollback / uninstall

If you used the install script:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\rollback.ps1              # restore your previous config
powershell -ExecutionPolicy Bypass -File .\scripts\rollback.ps1 -RemoveTheme # ...and delete the theme folder
```

Manually: switch to another theme (above), then delete
`%APPDATA%\spicetify\Themes\Cupertino`. Through Marketplace: open
**Marketplace → Installed** and click **Uninstall** on Cupertino.

To remove Spicetify's changes from Spotify completely:
`spicetify restore`.

## Files

| Path | Purpose |
|---|---|
| `Cupertino/color.ini` | Colour scheme `[Dark]` |
| `Cupertino/user.css` | Layout and styling |
| `Cupertino/theme.js` | Sidebar navigation, "Search" placeholder, responsive player placement. Runs only while the theme is active |
| `manifest.json` | Marketplace listing |
| `scripts/install.ps1`, `scripts/rollback.ps1` | Windows install / undo |

## Good to know

- **Library and track rows** keep Spotify's heights (64px and 56px). Spotify's
  virtual scrolling depends on those exact sizes. For tighter library rows,
  choose Recents ☰ → **Compact** in Your Library.
- **Caption buttons** (minimise / maximise / close) are drawn by Spotify
  itself on a translucent dark backing. A theme can't restyle them; Cupertino
  sizes the bar so they line up.
- **Spotify's own fullscreen button** is hidden by some lyrics extensions
  (e.g. Spicy Lyrics), which add their own. Cupertino keeps those visible.
- **Not added**: Apple-only features with no Spotify equivalent (Radio,
  Lossless badges, ratings). The theme adds no non-functional controls.
- The theme makes **no network requests** and stores nothing.

## Troubleshooting

- **Layout broken after a Spotify update**: `spicetify backup apply`. If it's
  still broken, open an issue with your Spotify and Spicetify versions
  (`spicetify -v`).
- **Theme not applied**: check `spicetify config current_theme` prints
  `Cupertino`, then run `spicetify apply`.
- **Marketplace says a local theme is in use**: expected while
  `current_theme` is `Cupertino`. Marketplace themes only apply when it is
  `marketplace`.

## Credits

Made by [1osamma](https://github.com/1osamma). Inspired by the design of
Apple Music. Not affiliated with, endorsed by or sponsored by Apple Inc. or
Spotify AB; "Apple Music" and "Spotify" are trademarks of their owners.
Screenshots show Spotify's own content for illustration.

Licensed under the [MIT License](LICENSE).

# Changelog

## 1.1.1

- Spicy Lyrics full view: the toolbar offset that clears Spotify's "…" menu
  now applies only when the toolbar is on the left. With the now-playing
  panel on the right, the toolbar keeps its own position near the top-right.
- Verified the Marketplace install: one theme.js, one stylesheet, and clean
  switching to another theme and back.

## 1.1.0

- Top bar is 64px, matching the title-bar height Spotify reports to Windows:
  minimise / maximise / close line up and no longer reach into the right panel.
- Search field and Spicy Lyrics' fullscreen toolbar leave room for Spotify's
  native "…" menu (Windows / macOS); full screen reclaims the space.
- Volume slider keeps a fixed 92px track with fill and thumb; in tight space
  it opens from the volume icon.
- Right-hand player buttons are never clipped. Extension buttons (e.g. a
  lyrics fullscreen toggle) stay reachable.
- The player measures its own space and moves to a bottom bar in small
  windows; the collapsed sidebar is supported.
- `theme.js` only runs while Cupertino's CSS is loaded and cleans up when you
  switch themes; safe to load twice (local + Marketplace).
- Play pill also works on playlists with a hero image; the sticky header
  keeps the round button.
- "Home" title aligns with the centred content column on wide screens.

## 1.0.0

- First version: top-bar LCD player, full-height sidebar with navigation,
  flat flush panels, large artwork, Apple-style headers and track lists.

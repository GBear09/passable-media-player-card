# Changelog

## [2.0.1] - 2026-12-18

### Fixed
- Fixed a critical reactivity bug where ES2022 public class field initializers shadowed `LitElement`'s `static get properties()` prototype accessors on both the card and editor classes, causing `hass`, `config`, and UI state updates (tabs, sheets, drawers, mixer, popups, sliders, toggles) to silently fail to trigger re-renders.
- Switched `tsconfig.json` to `"useDefineForClassFields": false`, used `declare` type annotations on reactive properties, and moved all default state initialization into `constructor()` after `super()`.

## [2.0.0] - 2026-12-18

### Changed (Ground-Up Rewrite)
- Replaced the Preact / Emotion / ArkType / Vite `mediocre-hass-media-player-cards` fork with a native **Home Assistant `LitElement`** Web Component compiled with `esbuild` (zero runtime dependencies, ~85% smaller bundle).
- Aligned all Material 3 Expressive primitives with the Passable card family (`passable-room-card`, `passable-controls-card`, `passable-home-broadcast-card`):
  - `.slider-track` + `.dimmer-range` vertical capsule sliders with `− / +` volume tracks
  - Animated wavy SVG progress scrubber while playing (straight bar when paused)
  - `.m3-switch` toggles inside `.surface-row` containers
  - Connected M3 `.popup-tabs` segmented navigation
  - Standardized M3 dialogs & bottom sheets with leading-left `.close-button`
  - Native 24×24 `<canvas>` dynamic album-art color palette extractor
- Replaced the separate speaker-grouping tab with **inline 1-tap Quick-Link speaker chips** and an expandable **`Mix (N)` group volume mixer** on Now Playing and Compact cards (including `passable-room-card` popups).
- Removed the legacy `Custom Buttons` tab; Speaker EQ & Music Assistant queue options live directly in the native Settings sheet with live reactive `hass.states` (no polling timer).
- Added automatic discovery for paired `*_ma` entities, `button.<speaker>_ma_favorite_current_song`, device-scoped Sonos EQ entities, and `GROUPING`-capable (`524288`) peers.
- Dropped unused upstream Lyrion/LMS/Squeezebox code and non-English translation bundles.
- Upgraded `passable-media-player-card` to `Type = "lit"` in `verify-passable-cards.ps1`.
- Preserved backward-compatible element aliases (`passable-multi-media-player-card`, `mediocre-media-player-card`, etc.) for seamless drop-in upgrades.

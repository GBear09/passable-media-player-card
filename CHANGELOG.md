# Changelog

## [2.0.8] - 2026-12-25

### Fixed
- **Mobile "Now" tab scrolling (4+ grouped speakers):** Rendered the mobile "Now" tab inside `.hub-now-col thin-scroll` instead of `.hub-right-col` (`overflow: hidden`), added `overscroll-behavior: contain`, and allowed `.now-pane` to grow past `100%` height (`height: auto; min-height: 100%; flex: 1 0 auto;`) inside `.hub-now-col` and `.popup-body` so users can scroll down to adjust every grouped speaker's volume with bottom padding intact.
- **Mobile album-art container sizing:** Moving the mobile "Now" tab into `.hub-now-col` also activates the `.hub-now-col .art-stage` / `.hub-now-col .mp-art-frame` square album-art sizing rules on mobile.

## [2.0.7] - 2026-12-21

### Fixed
- **Favorites (Heart) button:** Synced active track favorite status from Music Assistant on all tabs (not just when the Queue tab is open), added immediate optimistic heart toggle with post-action cache invalidation & refresh, removed the `library://`-only guard on `unfavorite_current_item`, and gated the heart button to Music Assistant-synced tracks.
- **Resume after long pause:** Routed Play/Resume/Pause to the paired `*_ma` Music Assistant entity when the displayed track is Music Assistant-backed (with `music_assistant.play_media` fallback if the MA queue was cleared while idle), so Sonos speakers don't try to resume an expired HTTP stream URL.
- **Sticky room focus on pause:** Kept focus pinned on the active speaker when interacted with or when it transitions `playing` → `paused` until you manually switch rooms or reopen the sheet, emitted `passable-media-room-changed` for host sheets, added `setActiveRoom(entityId)`, and ranked actively `playing` players ahead of `paused` players in `selectActiveRoom()`.
- **Discover button & popup layout:** Removed the redundant top-bar `mdi:radio-tower` button in favor of the inline 3-star sparkles (`mdi:creation`) button with a tooltip, and added `flex-shrink: 0` to `.chip-strip`, `.action-pill`, and `.popup-body > *` so the Song/Artist/Album Radio pills are no longer squished in the Radio & Similar Music popup.
- **Dynamic Power button:** Hid the Power button for speakers that do not expose `TURN_ON` / `TURN_OFF` in `supported_features` (such as Sonos speakers) and used explicit `turn_on` / `turn_off` calls where supported.

## [2.0.6] - 2026-12-20

### Fixed
- Rendered Settings, Discover, Transfer, and Room Switcher popups outside `<ha-card>` as full-size bottom sheets/dialogs (`.popup-overlay.sub-sheet`) on `compact` and `mini` cards (including inside `passable-room-card`), instead of cramping them inside the compact card's bounds. Kept `layout: "hub"` scoped inside the tall hub card when `_popupOpen` is closed.
- Stacked `.popup-overlay.sub-sheet` (`z-index: 10000`) above `_renderFullPopup` (`z-index: 9999`), applied dynamic album-art `palStyle` to non-scoped sub-sheets, capped `.popup-content` at `min(88dvh, 92%)`, and added safe-area bottom padding on mobile non-scoped sheets.
- Removed unused `container-type: inline-size;` on `:host` so older WebKit/Safari engines do not trap `position: fixed` overlays inside `:host`.

## [2.0.5] - 2026-12-20

### Fixed
- Added interactive swipe-to-close gesture support on all 5 internal popups (Switch Active Room, Transfer Queue, Settings, Discover, and Full Popup) with smooth drag/fade animations and velocity/distance dismiss.
- Isolated touch events (`stopPropagation()` on `.popup-overlay`) and `Escape` handling so swiping or dismissing an active inner popup never closes an enclosing popup sheet (such as `passable-navbar` or `passable-room-card`).
- Added `overscroll-behavior: contain`, `touch-action: none` on `.drag-handle` / `.popup-header`, and `role="dialog" aria-modal="true"` on popup contents.

## [2.0.4] - 2026-12-20

### Fixed
- Fixed the playing media progress bar squiggly wave to use a constant `28px` Material 3 wavelength (1 cycle/s horizontal scroll) instead of stretching a fixed 10-cycle `viewBox` across the active playback width.
- Extended the repeating SVG pattern path past both tile boundaries to eliminate seam notches and animated the `<svg>` container (`width: calc(100% + 28px)`) directly for reliable WebKit/Safari rendering.
- Synced `CARD_VERSION` in `src/index.ts` with the package/bundle version (`2.0.4`).

## [2.0.3] - 2026-12-20

### Fixed
- Constrained album art inside `.hub-now-col` using `container-type: size` and `width/height: min(100cqi, 100cqb, 248px)` (with `flex: 1 1 0; flex-shrink: 1` on `.art-stage` and `flex-shrink: 0` on sibling controls) so artwork scales down smoothly on shorter mobile sheets without overlapping the speaker pill or track title.
- Tightened `.now-pane` padding and gap slightly in `mode-in-card` to give mobile sheets extra breathing room.

## [2.0.2] - 2026-12-19

### Fixed
- Fixed dynamic album-artwork coloring by prioritizing chromatic pixels over neutral/gray backgrounds (which previously mapped to hue `0`), increasing surface/accent saturation richness, avoiding `crossOrigin="anonymous"` on same-origin `/api/media_player_proxy/` URLs, avoiding sticky error caching, and adding a `mass_queue/download_and_encode_image` fallback for CORS-blocked cross-origin artwork.
- Applied `--ha-card-background` and a subtle `.has-art-palette` radial accent wash directly on `<ha-card>` so dynamic album colors are clearly visible.

### Added
- Enhanced the **Switch Active Room** speaker popup to display how many speakers are playing, show a status pill (`Playing`, `Paused`, `Idle`, etc.) on every speaker row alongside the `Active` badge, show the current track title/artist when playing or paused, and add a per-speaker Play/Pause button.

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

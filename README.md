# Passable Media Player Card (`v2.0.0`)

A ground-up, zero-dependency **native Lit** Material 3 Expressive media player card for Home Assistant — built for **Sonos / hardware speakers, TVs, Music Assistant, and `mass_queue`**, with full visual parity across the Passable dashboard card family.

## Key Features
- **Zero Runtime Dependencies (~85% smaller)**: Extracts Home Assistant's in-memory `LitElement` prototype at runtime and compiles via `esbuild` into a single `passable-media-player-card.js` bundle.
- **Passable Family Material 3 Expressive UI**:
  - `.slider-track` + vertical capsule thumb sliders (EQ & Volume with embedded `− / +`)
  - Animated wavy SVG progress scrubber when playing (straight bar when paused)
  - `.m3-switch` toggles inside `.surface-row` cards
  - Connected M3 `.popup-tabs` navigation (Queue / Search / Browse / Rooms on desktop; Now / Search / Browse / Queue on mobile)
  - Native `<canvas>` dynamic album-art palette extraction (`use_art_colors: true`)
  - Standardized M3 bottom sheets & dialogs with leading-left `.close-button`
- **Zero-Tab-Switch Speaker Linking**: Inline Quick-Link speaker chips and expandable `Mix (N)` group volume mixer right on Now Playing (and auto-enabled in `compact` room cards and `passable-room-card` popups via `MediaPlayerEntityFeature.GROUPING` `524288`).
- **Auto-Discovery**: Automatically pairs `<speaker>_ma`, `button.<speaker>_ma_favorite_current_song`, device-scoped Sonos EQ entities (`number`/`switch`/`select`), and matching-platform groupable peers.
- **Full Music Assistant & `mass_queue` Suite**: Queue management (jump, play next, remove, clear up next, 2-tap armed clear), Search / Favorites / For You recommendations, HA Media Browser, Radio Mix (`replace_next`), Similar Tracks & Artists Discover sheet, Queue Transfer, and MA Autoplay / Crossfade toggles.
- **Drop-In Backward Compatibility**: Registers aliases for `passable-media-player-card`, `passable-multi-media-player-card`, `passable-massive-media-player-card`, `passable-chip-media-player-group-card`, and legacy `mediocre-*` element tags.

## Minimal Configuration
### Compact Room / TV Card
```yaml
type: custom:passable-media-player-card
entity_id: media_player.living_room
use_art_colors: true
tap_opens_popup: true
```

### Multi-Room Hub Card
```yaml
type: custom:passable-media-player-card
layout: hub
entity_id: media_player.living_room
height: 700px
media_players:
  - entity_id: media_player.living_room
  - entity_id: media_player.kitchen
  - entity_id: media_player.dining_room
  - entity_id: media_player.maggie_s_speaker
    can_be_grouped: false
```

## Development
```bash
npm run typecheck
npm run build
```

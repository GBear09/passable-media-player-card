# Changelog

All notable changes to **Passable Media Player Card** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.12.0] - 2026-12-01

### Added

- **Material 3 Expressive (M3E) Design System**: Prioritized Nerwyn's Material You Theme (`--md-sys-color-surface-container-high`, `--md-sys-color-surface-container-low`, `--md-sys-color-on-surface`, `--md-sys-color-on-surface-variant`, `--md-sys-color-outline-variant`) with `--mmpc-*` overrides and standard Home Assistant fallbacks, updated `theme.sizes.cardBorderRadius` to `var(--ha-card-border-radius, var(--md-sys-shape-corner-extra-large, 28px))`, and added M3E motion constants (`spatialFast`, `spatialDefault`, `effectsFast`, `effectsDefault`).
- **Home Assistant Sections Grid Support**: Added default `getGridOptions()` (`{ columns: 12, min_columns: 6, rows: "auto", min_rows: 1 }`) on `CardWrapper` and `getGridOptions()` on `mediocre-chip-media-player-group-card`.
- **Expressive Shape Morphing & Reduced Motion**: Added spring-animated `:active` corner morphing (`12px`/`8px`), `--wa-focus-ring` `:focus-visible` focus rings, and `@media (prefers-reduced-motion: reduce)` guards on `IconButton`, `Chip`, inputs, menus, and sheets.

### Changed

- **Standardized Dialog & Bottom Sheet Chrome**:
  - **`MassivePopUp`**: Moved the close (`mdi:close`) button to the leading left of the header (keeping `mdi:dots-vertical` on the right), applied M3E `spatialDefault` spring motion and `--ha-dialog-scrim-backdrop-filter`, and removed the malformed light-mode box-shadow rule.
  - **`MassDiscoverSheet`**: Moved `mdi:close` to the leading left of the header (alongside leading back navigation when stacked), updated the drag handle to `32×4px` using `--ha-bottom-sheet-handle-color` / `--md-sys-color-on-surface-variant`, and switched the sheet surface to M3 dialog surface tokens with `28px 28px 0 0` corners.
  - **`SpeakerSettingsBottomSheet`**: Moved `mdi:close` to the leading left of the header and replaced hardcoded dark-only scrim/handle/border/switch-row colors with M3 surface, divider, and scrim tokens.
- **Neutral Container & Dynamic Artwork Color Compatibility**: Replaced `--secondary-background-color` usages in inputs/selects with `var(--md-sys-color-surface-container, var(--secondary-background-color))`, removed cyclic `--ha-card-border-radius` in panel mode, and updated `useArtworkColors` to emit scoped `--md-sys-color-*` variables alongside HA theme variables so dynamic album-art theming continues to work seamlessly under Material You.

## [1.11.3] - 2026-11-20

### Fixed

- Scope speaker settings discovery to speaker `device_id` instead of room prefix.

## [1.11.2] - 2026-11-19

### Fixed

- Re-render card on DOM reconnect after view cache/masonry detach.

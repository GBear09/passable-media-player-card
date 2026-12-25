export function buildCardStyles(css: (strings: TemplateStringsArray, ...values: unknown[]) => unknown): unknown {
  return css`
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: var(--ha-font-family-body, var(--font-family, inherit));

      /* Material 3 Expressive Surface Hierarchy (Passable Family Parity) */
      --m3-surface-low: var(--md-sys-color-surface-container-low, rgba(128, 128, 128, 0.05));
      --m3-surface: var(--md-sys-color-surface-container, var(--ha-card-background, var(--card-background-color)));
      --m3-surface-high: var(--md-sys-color-surface-container-high, rgba(128, 128, 128, 0.1));
      --m3-surface-highest: var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.16));
      --m3-on-surface: var(--md-sys-color-on-surface, var(--primary-text-color));
      --m3-on-surface-variant: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      --m3-outline-variant: var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));
      --m3-state-hover: color-mix(in srgb, var(--m3-on-surface) 8%, transparent);
      --m3-state-press: color-mix(in srgb, var(--m3-on-surface) 14%, transparent);

      /* Material 3 Accent & Semantic Roles */
      --m3-primary: var(--md-sys-color-primary, var(--primary-color, #0284c7));
      --m3-on-primary: var(--md-sys-color-on-primary, var(--text-primary-color, #ffffff));
      --m3-primary-container: var(--md-sys-color-primary-container, color-mix(in srgb, var(--m3-primary) 18%, transparent));
      --m3-on-primary-container: var(--md-sys-color-on-primary-container, var(--m3-primary));
      --m3-secondary-container: var(--md-sys-color-secondary-container, color-mix(in srgb, var(--m3-primary) 14%, var(--m3-surface-high)));
      --m3-on-secondary-container: var(--md-sys-color-on-secondary-container, var(--m3-on-surface));
      --m3-good: var(--success-color, #16a34a);
      --m3-warn: var(--warning-color, #ea580c);
      --m3-danger: var(--md-sys-color-error, var(--error-color, #dc2626));

      /* Material 3 Expressive Shape Scale */
      --m3-radius-card: var(--ha-card-border-radius, var(--md-sys-shape-corner-extra-large, 28px));
      --m3-radius-lg: var(--md-sys-shape-corner-large, 16px);
      --m3-radius-md: var(--md-sys-shape-corner-medium, 12px);
      --m3-radius-sm: var(--md-sys-shape-corner-small, 8px);
      --m3-radius-full: var(--md-sys-shape-corner-full, 9999px);

      /* Material 3 Expressive Spring Motion */
      --m3-spatial-fast: var(--md-sys-motion-expressive-spatial-fast, 350ms cubic-bezier(0.42, 1.67, 0.21, 0.9));
      --m3-spatial-default: var(--md-sys-motion-expressive-spatial-default, 500ms cubic-bezier(0.38, 1.21, 0.22, 1));
      --m3-effects-fast: var(--md-sys-motion-expressive-effects-fast, 150ms cubic-bezier(0.31, 0.94, 0.34, 1));
      --m3-effects-default: var(--md-sys-motion-expressive-effects-default, 200ms cubic-bezier(0.34, 0.8, 0.34, 1));
      --m3-focus-ring: var(--wa-focus-ring, 3px solid var(--md-sys-color-secondary, var(--m3-primary)));
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button:focus-visible,
    input:focus-visible,
    select:focus-visible {
      outline: var(--m3-focus-ring);
      outline-offset: 2px;
    }

    ha-card.mp-card {
      position: relative;
      display: flex;
      flex-direction: column;
      background: var(--mp-bg, var(--m3-surface));
      color: var(--mp-on-bg, var(--m3-on-surface));
      border-radius: var(--m3-radius-card);
      border-width: var(--ha-card-border-width, 1px);
      border-style: var(--ha-card-border-style, solid);
      border-color: var(--ha-card-border-color, var(--mp-outline, var(--m3-outline-variant)));
      box-shadow: var(--ha-card-box-shadow, none);
      overflow: hidden;
      width: 100%;
      transition: background var(--m3-effects-default), color var(--m3-effects-default), border-color var(--m3-effects-default);
    }

    ha-card.mp-card.has-art-palette:not(.transparent-home) {
      background:
        radial-gradient(
          circle at 25% 12%,
          color-mix(in srgb, var(--mp-accent) 18%, transparent),
          transparent 62%
        ),
        var(--mp-bg, var(--m3-surface));
    }

    ha-card.mp-card.transparent-home {
      background: transparent;
      border-color: transparent;
    }

    ha-card.mp-card.mode-panel {
      height: 100%;
      max-height: calc(100vh - 24px - var(--header-height, 16px));
    }

    ha-card.mp-card.mode-in-card {
      border: none;
      box-shadow: none;
      background: var(--mp-bg, transparent);
    }

    /* Hub Layouts */
    .hub-shell {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr) auto;
      height: 100%;
      min-height: 0;
    }

    .hub-shell.desktop {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr) auto;
      grid-template-areas:
        "now right"
        "now nav";
    }

    .hub-now-col {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    .hub-shell.desktop .hub-now-col {
      grid-area: now;
      border-right: 1px solid var(--mp-outline, var(--m3-outline-variant));
    }

    .hub-right-col {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }

    .hub-shell.desktop .hub-right-col {
      grid-area: right;
    }

    .hub-footer {
      display: flex;
      flex-direction: column;
      min-width: 0;
      background: color-mix(in srgb, var(--mp-surface, var(--m3-surface-low)) 88%, transparent);
      border-top: 1px solid var(--mp-outline, var(--m3-outline-variant));
    }

    .hub-shell.desktop .hub-footer {
      grid-area: nav;
    }

    .hub-nav-wrap {
      padding: 8px 12px;
    }

    /* Connected M3 Expressive Tabs (Exact match to passable-room-card.js & passable-controls-card.js) */
    .popup-tabs {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 2px;
      width: 100%;
      flex-shrink: 0;
    }

    .popup-tabs.cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .popup-tabs.cols-3 {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .popup-tab {
      position: relative;
      overflow: hidden;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 7px 6px;
      min-height: 40px;
      border-radius: var(--m3-radius-sm);
      background: var(--mp-surface-highest, var(--m3-surface-highest));
      border: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 55%, transparent);
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      font-family: inherit;
      font-size: 12px;
      line-height: 1.15;
      font-weight: 600;
      text-align: center;
      cursor: pointer;
      user-select: none;
      transition:
        border-radius var(--m3-spatial-fast),
        transform var(--m3-spatial-fast),
        background var(--m3-effects-fast),
        color var(--m3-effects-fast),
        border-color var(--m3-effects-fast);
    }

    .popup-tab.inline {
      flex-direction: row;
      gap: 6px;
      min-height: 36px;
      padding: 6px 10px;
    }

    .popup-tab:first-child {
      border-start-start-radius: var(--m3-radius-full);
      border-end-start-radius: var(--m3-radius-full);
    }

    .popup-tab:last-child {
      border-start-end-radius: var(--m3-radius-full);
      border-end-end-radius: var(--m3-radius-full);
    }

    .popup-tab ha-icon {
      --mdc-icon-size: 17px;
      flex-shrink: 0;
    }

    .popup-tab span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .popup-tab:hover {
      background: var(--m3-state-hover);
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .popup-tab:active {
      border-radius: 10px;
      transform: scale(0.96);
    }

    .popup-tab.active-tab {
      border-radius: var(--m3-radius-full);
      background: var(--mp-primary-container, var(--m3-primary-container));
      color: var(--mp-on-primary-container, var(--m3-on-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 45%, transparent);
      font-weight: 700;
    }

    /* Now Playing Pane */
    .now-pane {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 16px;
      height: 100%;
      min-height: 0;
      justify-content: space-between;
    }

    .hub-now-col > .now-pane,
    .popup-body > .now-pane {
      height: auto;
      min-height: 100%;
      flex: 1 0 auto;
    }

    ha-card.mode-in-card .now-pane {
      gap: 10px;
      padding: 12px 14px;
    }

    .now-pane > * {
      flex-shrink: 0;
    }

    .mp-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }

    .room-focus-pill {
      position: relative;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 10px 6px 12px;
      border-radius: var(--m3-radius-full);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      min-width: 0;
      max-width: 100%;
      transition: transform var(--m3-spatial-fast), background var(--m3-effects-fast), border-radius var(--m3-spatial-fast);
    }

    .room-focus-pill:active {
      transform: scale(0.96);
      border-radius: var(--m3-radius-md);
    }

    .room-focus-pill ha-icon {
      --mdc-icon-size: 18px;
      color: var(--mp-accent, var(--m3-primary));
      flex-shrink: 0;
    }

    .room-focus-pill ha-icon.chev {
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      --mdc-icon-size: 18px;
    }

    .room-focus-pill span.label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .count-accent {
      color: var(--mp-accent, var(--m3-primary));
      font-weight: 700;
    }

    .top-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .icon-circle-btn {
      position: relative;
      overflow: hidden;
      width: 36px;
      height: 36px;
      border-radius: var(--m3-radius-full);
      border: 1px solid transparent;
      background: transparent;
      color: var(--mp-on-bg, var(--m3-on-surface));
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: transform var(--m3-spatial-fast), border-radius var(--m3-spatial-fast), background var(--m3-effects-fast), color var(--m3-effects-fast);
    }

    .icon-circle-btn.filled {
      background: var(--mp-surface-high, var(--m3-surface-high));
      border-color: color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 65%, transparent);
    }

    .icon-circle-btn.lg {
      width: 44px;
      height: 44px;
      --mdc-icon-size: 26px;
    }

    .icon-circle-btn.sm {
      width: 32px;
      height: 32px;
      --mdc-icon-size: 18px;
    }

    .icon-circle-btn ha-icon {
      --mdc-icon-size: 20px;
    }

    .icon-circle-btn.lg ha-icon {
      --mdc-icon-size: 28px;
    }

    .icon-circle-btn:hover {
      background: var(--m3-state-hover);
    }

    .icon-circle-btn:active {
      border-radius: var(--m3-radius-md);
      transform: scale(0.92);
    }

    .icon-circle-btn.accent {
      color: var(--mp-accent, var(--m3-primary));
    }

    .icon-circle-btn.heart-on {
      color: var(--m3-danger);
    }

    .icon-circle-btn.muted {
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .icon-circle-btn.active {
      background: var(--mp-primary-container, var(--m3-primary-container));
      color: var(--mp-on-primary-container, var(--m3-on-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 40%, transparent);
    }

    .icon-circle-btn:disabled {
      opacity: 0.4;
      pointer-events: none;
    }

    /* Artwork */
    .art-stage {
      flex: 1 1 0;
      flex-shrink: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 112px;
      padding: 2px 0;
      overflow: hidden;
    }

    .hub-now-col .art-stage {
      width: 100%;
      container-type: size;
    }

    .mp-art-frame {
      width: 100%;
      max-width: 248px;
      max-height: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 22px;
      overflow: hidden;
      position: relative;
      background: var(--mp-surface-high, var(--m3-surface-high));
      border: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 60%, transparent);
      box-shadow: var(--md-sys-elevation-level2, 0 6px 20px rgba(0, 0, 0, 0.22));
    }

    .hub-now-col .mp-art-frame {
      width: min(100cqi, 100cqb, 248px);
      height: min(100cqi, 100cqb, 248px);
      max-width: none;
      max-height: none;
    }

    .mp-art-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mp-art-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      --mdc-icon-size: 64px;
    }

    /* Metadata Row */
    .mp-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }

    .mp-meta-center {
      flex: 1;
      min-width: 0;
      text-align: center;
    }

    .mp-title {
      font-size: 17px;
      font-weight: 700;
      line-height: 1.25;
      color: var(--mp-on-bg, var(--m3-on-surface));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mp-subtitle {
      font-size: 13px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 2px;
    }

    /* Passable Wavy Expressive Progress Bar (Exact match to passable-room-card.js) */
    .mp-progress-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .progress-hit-area {
      position: relative;
      width: 100%;
      padding: 8px 0;
      margin: -8px 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      min-height: 24px;
      touch-action: none;
    }

    .progress-root {
      position: relative;
      height: 12px;
      width: 100%;
      display: flex;
      align-items: center;
    }

    .inactive-track {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 4px;
      border-radius: 2px;
      background: var(--mp-track-bg, var(--m3-secondary-container));
      pointer-events: none;
    }

    .active-straight {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 4px;
      border-radius: 2px;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
    }

    .active-wave-clip {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 12px;
      overflow: hidden;
      pointer-events: none;
    }

    .active-wave-svg {
      display: block;
      width: calc(100% + 28px);
      height: 12px;
      animation: wave-scroll 1s linear infinite;
      will-change: transform;
    }

    @keyframes wave-scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-28px); }
    }

    .progress-thumb {
      position: absolute;
      top: 50%;
      width: 4px;
      height: 16px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-accent, var(--m3-primary));
      transform: translate(-50%, -50%);
      pointer-events: none;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      z-index: 2;
    }

    .progress-stop-dot {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
    }

    .progress-times {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      font-variant-numeric: tabular-nums;
    }

    /* Transport Controls */
    .mp-transport-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    .play-hero-btn {
      position: relative;
      overflow: hidden;
      width: 58px;
      height: 58px;
      border-radius: var(--m3-radius-full);
      border: none;
      background: var(--mp-accent, var(--m3-primary));
      color: var(--mp-bg, var(--m3-on-primary));
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 32px;
      box-shadow: var(--md-sys-elevation-level2, 0 4px 14px rgba(0, 0, 0, 0.24));
      transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .play-hero-btn.playing {
      border-radius: 18px;
    }

    .play-hero-btn:active {
      border-radius: 16px;
      transform: scale(0.93);
    }

    /* Passable M3 Expressive Slider (Exact match to passable-room-card.js & passable-controls-card.js) */
    .mp-vol-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .slider-row {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .slider-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      width: 86px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex-shrink: 0;
    }

    .slider-val {
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      width: 38px;
      text-align: right;
      flex-shrink: 0;
    }

    .slider-track {
      position: relative;
      flex: 1;
      min-width: 64px;
      height: 16px;
      border-radius: 8px;
      background: var(--mp-track-bg, var(--m3-secondary-container));
      display: flex;
      align-items: center;
    }

    .slider-track::after {
      content: "";
      position: absolute;
      right: 6px;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
      z-index: 1;
    }

    .slider-track.vol-track::after {
      display: none;
    }

    .slider-fill {
      height: 100%;
      border-radius: 8px 2px 2px 8px;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
      z-index: 1;
    }

    .vol-sign {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      font-size: 12px;
      font-weight: 800;
      pointer-events: none;
      z-index: 2;
      opacity: 0.72;
      line-height: 1;
    }

    .vol-sign.left {
      left: 7px;
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .vol-sign.right {
      right: 7px;
      color: var(--mp-accent, var(--m3-primary));
    }

    .dimmer-range {
      position: absolute;
      inset: -8px 0;
      width: 100%;
      height: 32px;
      margin: 0;
      -webkit-appearance: none;
      appearance: none;
      background: transparent;
      cursor: pointer;
      z-index: 3;
    }

    .dimmer-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 4px;
      height: 26px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-accent, var(--m3-primary));
      border: none;
      box-shadow: 0 0 0 3px var(--mp-bg, var(--m3-surface-low));
      transition: width var(--m3-effects-fast), height var(--m3-effects-fast);
    }

    .dimmer-range:active::-webkit-slider-thumb {
      width: 2px;
      height: 30px;
    }

    .dimmer-range::-moz-range-thumb {
      width: 4px;
      height: 26px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-accent, var(--m3-primary));
      border: none;
      box-shadow: 0 0 0 3px var(--mp-bg, var(--m3-surface-low));
    }

    .stepper-btn {
      width: 30px;
      height: 30px;
      border-radius: 10px;
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 16px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .stepper-btn:active {
      transform: scale(0.9);
    }

    /* Inline Quick-Link Speakers & Group Volume Mixer */
    .quick-link-box {
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
    }

    .quick-link-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .quick-link-title {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-weight: 600;
    }

    .quick-link-title ha-icon {
      --mdc-icon-size: 15px;
    }

    .chip-strip {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 2px;
      flex-shrink: 0;
    }

    .chip-strip::-webkit-scrollbar {
      display: none;
    }

    .link-chip {
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 11px;
      border-radius: var(--m3-radius-full);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      transition:
        transform var(--m3-spatial-fast),
        border-radius var(--m3-spatial-fast),
        background var(--m3-effects-fast),
        border-color var(--m3-effects-fast),
        color var(--m3-effects-fast);
    }

    .link-chip ha-icon {
      --mdc-icon-size: 15px;
    }

    .link-chip:active {
      transform: scale(0.95);
      border-radius: var(--m3-radius-md);
    }

    .link-chip.selected {
      background: var(--mp-primary-container, var(--m3-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 52%, transparent);
      color: var(--mp-on-primary-container, var(--m3-on-primary-container));
      font-weight: 700;
    }

    .link-chip.busy {
      opacity: 0.6;
      pointer-events: none;
    }

    .text-action-btn {
      background: transparent;
      border: none;
      color: var(--mp-accent, var(--m3-primary));
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: var(--m3-radius-full);
      cursor: pointer;
      white-space: nowrap;
    }

    .text-action-btn:hover {
      background: var(--m3-state-hover);
    }

    .mixer-panel {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: var(--m3-radius-lg);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface, var(--m3-surface-low));
    }

    .mixer-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      font-weight: 700;
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    /* Status Pills & Mini Pills (Passable Parity) */
    .status-pill,
    .mini-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border-radius: var(--m3-radius-full);
      font-weight: 700;
      white-space: nowrap;
      flex-shrink: 0;
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 16%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      border: 1px solid color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 32%, transparent);
    }

    .status-pill {
      font-size: 12px;
      padding: 4px 10px;
    }

    .mini-pill {
      font-size: 12px;
      padding: 2px 8px;
    }

    .mini-pill.playing,
    .status-pill.playing {
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 18%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 42%, transparent);
    }

    .room-row-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .room-title-row {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .mini-pill.neutral,
    .status-pill.neutral {
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      border-color: var(--mp-outline, var(--m3-outline-variant));
    }

    .mini-pill.danger,
    .status-pill.danger {
      background: color-mix(in srgb, var(--m3-danger) 16%, transparent);
      color: var(--m3-danger);
      border-color: color-mix(in srgb, var(--m3-danger) 35%, transparent);
    }

    .icon-well {
      width: 40px;
      height: 40px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 16%, transparent);
      color: var(--mp-accent, var(--m3-primary));
    }

    .icon-well ha-icon {
      --mdc-icon-size: 20px;
    }

    /* Right Pane Views */
    .pane-root {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      overflow: hidden;
    }

    .pane-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--mp-outline, var(--m3-outline-variant));
      flex-shrink: 0;
    }

    .pane-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .pane-sub {
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .pane-scroll {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      min-height: 0;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .thin-scroll::-webkit-scrollbar {
      width: 5px;
    }

    .thin-scroll::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, var(--m3-on-surface-variant) 32%, transparent);
      border-radius: var(--m3-radius-full);
    }

    .media-list-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 9px;
      border-radius: var(--m3-radius-lg);
      border: 1px solid transparent;
      background: transparent;
      color: var(--mp-on-bg, var(--m3-on-surface));
      transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast);
      content-visibility: auto;
      contain-intrinsic-size: 58px;
    }

    .media-list-row:hover {
      background: var(--mp-surface-high, var(--m3-surface-high));
    }

    .media-list-row.active {
      background: var(--mp-primary-container, var(--m3-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 40%, transparent);
    }

    .media-row-main {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
      background: transparent;
      border: none;
      color: inherit;
      font-family: inherit;
      text-align: left;
      padding: 0;
      cursor: pointer;
    }

    .row-thumb {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      overflow: hidden;
      flex-shrink: 0;
      background: var(--mp-surface-high, var(--m3-surface-high));
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .row-thumb.round {
      border-radius: var(--m3-radius-full);
    }

    .row-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .row-meta {
      min-width: 0;
      flex: 1;
    }

    .row-title {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--mp-on-bg, var(--m3-on-surface));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .row-sub {
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 1px;
    }

    .browse-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .browse-card {
      display: flex;
      flex-direction: column;
      border-radius: var(--m3-radius-lg);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface, var(--m3-surface-low));
      overflow: hidden;
      text-align: left;
      padding: 0;
      cursor: pointer;
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      transition: transform var(--m3-spatial-fast), border-color var(--m3-effects-fast);
    }

    .browse-card:active {
      transform: scale(0.97);
    }

    .browse-art {
      aspect-ratio: 16 / 10;
      width: 100%;
      background: var(--mp-surface-high, var(--m3-surface-high));
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .browse-art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .browse-text {
      padding: 8px 10px;
    }

    .search-controls {
      padding: 12px;
      border-bottom: 1px solid var(--mp-outline, var(--m3-outline-variant));
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex-shrink: 0;
    }

    .search-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .search-box {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 0 12px;
      height: 38px;
      border-radius: var(--m3-radius-full);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      min-width: 0;
    }

    .search-box ha-icon {
      --mdc-icon-size: 18px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      flex-shrink: 0;
    }

    .search-input {
      flex: 1;
      min-width: 0;
      background: transparent;
      border: none;
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 13px;
      outline: none;
    }

    .m3-select {
      height: 36px;
      padding: 0 10px;
      border-radius: var(--m3-radius-md);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .empty-state {
      text-align: center;
      padding: 28px 16px;
      font-size: 13px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    /* MiniPlayer Bar inside 1-Col Hub */
    .mini-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-bottom: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 60%, transparent);
    }

    /* Surface Rows & M3 Switch (Exact match to passable-controls-card.js) */
    .surface-row {
      background: var(--mp-surface, var(--m3-surface-low));
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      border-radius: var(--m3-radius-lg);
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-width: 0;
      transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast);
    }

    .surface-row.active {
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 13%, var(--mp-surface, var(--m3-surface-low)));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 45%, transparent);
    }

    .surface-row.clickable {
      cursor: pointer;
    }

    .row-leading {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }

    .row-icon {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 15%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      --mdc-icon-size: 18px;
    }

    .m3-switch {
      position: relative;
      width: 44px;
      height: 26px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-surface-highest, var(--m3-surface-highest));
      border: 1.5px solid var(--mp-outline, var(--m3-outline-variant));
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: background-color var(--m3-effects-fast), border-color var(--m3-effects-fast);
    }

    .m3-switch::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 17px;
      height: 17px;
      border-radius: 50%;
      background: var(--mp-on-muted, var(--m3-on-surface-variant));
      transition: transform var(--m3-spatial-fast), background-color var(--m3-effects-fast);
    }

    .m3-switch.on {
      background: var(--mp-accent, var(--m3-primary));
      border-color: var(--mp-accent, var(--m3-primary));
    }

    .m3-switch.on::after {
      transform: translateX(18px);
      background: var(--mp-bg, var(--m3-on-primary));
    }

    /* Compact & TV Card Layouts */
    .compact-wrap {
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .compact-wrap.off {
      opacity: 0.72;
    }

    .compact-top {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .compact-art {
      position: relative;
      width: 76px;
      height: 76px;
      border-radius: 16px;
      overflow: hidden;
      flex-shrink: 0;
      border: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 60%, transparent);
      background: var(--mp-surface-high, var(--m3-surface-high));
      padding: 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      --mdc-icon-size: 32px;
    }

    .compact-art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .compact-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .compact-header-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 6px;
    }

    .compact-controls-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
    }

    .compact-transport {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .compact-play-btn {
      width: 36px;
      height: 36px;
      border-radius: var(--m3-radius-full);
      border: none;
      background: var(--mp-accent, var(--m3-primary));
      color: var(--mp-bg, var(--m3-on-primary));
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      --mdc-icon-size: 20px;
      transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
    }

    .compact-play-btn.playing {
      border-radius: 12px;
    }

    .compact-drawer {
      padding-top: 10px;
      border-top: 1px solid var(--mp-outline, var(--m3-outline-variant));
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 320px;
      overflow-y: auto;
    }

    .mini-strip {
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    /* Section Label */
    .section-label {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .settings-group {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .action-pill {
      position: relative;
      overflow: hidden;
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      border-radius: var(--m3-radius-full);
      padding: 7px 14px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .action-pill.primary {
      background: var(--mp-accent, var(--m3-primary));
      color: var(--mp-bg, var(--m3-on-primary));
      border-color: transparent;
    }

    .action-pill.danger {
      background: color-mix(in srgb, var(--m3-danger) 18%, transparent);
      color: var(--m3-danger);
      border-color: color-mix(in srgb, var(--m3-danger) 40%, transparent);
    }

    .action-pill ha-icon {
      --mdc-icon-size: 16px;
    }

    .action-pill:active {
      transform: scale(0.95);
    }

    /* M3 Expressive Dialog & Bottom Sheet (Exact match to passable-room-card.js) */
    @keyframes ha-popup-backdrop-fade-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes ha-popup-dialog-in {
      from { opacity: 0; transform: scale(0.94) translateY(10px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes ha-popup-sheet-in {
      from { opacity: 0; transform: translateY(100%); }
      to { opacity: 1; transform: translateY(0); }
    }

    .popup-overlay {
      position: fixed;
      inset: 0;
      background-color: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
      backdrop-filter: var(--ha-dialog-scrim-backdrop-filter, none);
      -webkit-backdrop-filter: var(--ha-dialog-scrim-backdrop-filter, none);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 9999;
      overscroll-behavior: contain;
      animation: ha-popup-backdrop-fade-in var(--m3-effects-default) forwards;
    }

    .popup-overlay.sub-sheet {
      z-index: 10000;
    }

    .popup-overlay.scoped {
      position: absolute;
      align-items: flex-end;
      padding: 0;
      z-index: 50;
    }

    .popup-content {
      background-color: var(--ha-dialog-surface-background, var(--mp-surface-high, var(--m3-surface-high)));
      color: var(--mp-on-bg, var(--m3-on-surface));
      border-radius: var(--ha-dialog-border-radius, var(--m3-radius-card));
      width: 100%;
      max-width: 520px;
      max-height: 88vh;
      max-height: min(88dvh, 92%);
      padding: 14px 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: var(--md-sys-elevation-level3, 0 16px 40px rgba(0, 0, 0, 0.35));
      overflow: hidden;
      animation: ha-popup-dialog-in var(--m3-spatial-default) forwards;
    }

    .popup-overlay.scoped .popup-content {
      max-width: 100%;
      max-height: 86%;
      border-radius: 28px 28px 0 0;
      animation: ha-popup-sheet-in var(--m3-spatial-default) forwards;
    }

    .drag-handle {
      display: none;
      width: 36px;
      height: 4px;
      border-radius: 2px;
      background: color-mix(in srgb, var(--m3-on-surface-variant) 40%, transparent);
      margin: 0 auto 2px;
      flex-shrink: 0;
      touch-action: none;
    }

    .popup-overlay.scoped .drag-handle {
      display: block;
    }

    .popup-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--mp-outline, var(--m3-outline-variant));
      flex-shrink: 0;
      touch-action: none;
    }

    .close-button {
      position: relative;
      overflow: hidden;
      background: transparent;
      border: none;
      width: 40px;
      height: 40px;
      padding: 0;
      border-radius: var(--m3-radius-full);
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .close-button:hover {
      background: var(--m3-state-hover);
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .close-button:active {
      border-radius: var(--m3-radius-md);
      transform: scale(0.92);
    }

    .close-button ha-icon {
      --mdc-icon-size: 20px;
    }

    .popup-badge-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--m3-radius-md);
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 16%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
    }

    .popup-title-stack {
      min-width: 0;
      flex: 1;
    }

    .popup-title-stack h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-header-sub {
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-body {
      overflow-y: auto;
      overflow-x: hidden;
      display: flex;
      flex-direction: column;
      gap: 14px;
      min-height: 0;
      padding-right: 2px;
      overscroll-behavior: contain;
    }

    .popup-body > * {
      flex-shrink: 0;
    }

    /* Toast Snackbar */
    .toast {
      position: fixed;
      bottom: max(18px, env(safe-area-inset-bottom, 18px));
      left: 50%;
      transform: translateX(-50%) translateY(14px);
      background: var(--md-sys-color-inverse-surface, var(--m3-on-surface));
      color: var(--md-sys-color-inverse-on-surface, var(--m3-surface));
      padding: 10px 16px;
      border-radius: var(--m3-radius-full);
      font-size: 13px;
      font-weight: 600;
      pointer-events: none;
      opacity: 0;
      z-index: 10005;
      max-width: calc(100vw - 32px);
      box-shadow: var(--md-sys-elevation-level3, 0 8px 24px rgba(0, 0, 0, 0.28));
      transition: opacity var(--m3-effects-default), transform var(--m3-spatial-fast);
    }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    @media (max-width: 768px) {
      .popup-overlay {
        align-items: flex-end;
        padding: 0;
      }
      .popup-content {
        max-width: 100%;
        border-radius: 28px 28px 0 0;
        animation: ha-popup-sheet-in var(--m3-spatial-default) forwards;
      }
      .popup-overlay:not(.scoped) .popup-content {
        padding-bottom: max(18px, env(safe-area-inset-bottom, 18px));
      }
      .drag-handle {
        display: block;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `;
}

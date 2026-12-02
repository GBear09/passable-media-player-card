export const theme = {
  colors: {
    dialog:
      "var(--mmpc-dialog, var(--md-sys-color-surface-container-high, var(--ha-dialog-surface-background, var(--mdc-theme-surface, #fff))))",
    onDialog:
      "var(--mmpc-on-dialog, var(--md-sys-color-on-surface, var(--primary-text-color, #333)))",
    onDialogMuted:
      "var(--mmpc-on-dialog-muted, var(--md-sys-color-on-surface-variant, var(--secondary-text-color, #888)))",
    onDialogDivider:
      "var(--mmpc-on-dialog-divider, var(--md-sys-color-outline-variant, var(--divider-color, rgba(0, 0, 0, 0.12))))",
    card: "var(--mmpc-card, var(--md-sys-color-surface-container-low, var(--ha-card-background, var(--card-background-color))))",
    onCard:
      "var(--mmpc-on-card, var(--md-sys-color-on-surface, var(--primary-text-color, #333)))",
    onCardMuted:
      "var(--mmpc-on-card-muted, var(--md-sys-color-on-surface-variant, var(--secondary-text-color, #666)))",
    onCardDivider:
      "var(--mmpc-on-card-divider, var(--md-sys-color-outline-variant, var(--divider-color, rgba(0, 0, 0, 0.12))))",
  },
  sizes: {
    cardBorderRadius:
      "var(--ha-card-border-radius, var(--md-sys-shape-corner-extra-large, 28px))",
  },
  motion: {
    spatialFast:
      "var(--md-sys-motion-expressive-spatial-fast, 350ms cubic-bezier(0.42, 1.67, 0.21, 0.90))",
    spatialDefault:
      "var(--md-sys-motion-expressive-spatial-default, 500ms cubic-bezier(0.38, 1.21, 0.22, 1.00))",
    effectsFast:
      "var(--md-sys-motion-expressive-effects-fast, 150ms cubic-bezier(0.31, 0.94, 0.34, 1.00))",
    effectsDefault:
      "var(--md-sys-motion-expressive-effects-default, 200ms cubic-bezier(0.34, 0.80, 0.34, 1.00))",
  },
};

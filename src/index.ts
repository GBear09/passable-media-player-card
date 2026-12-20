import { createPassableMediaPlayerCardClass } from "./card";
import { createPassableMediaPlayerCardEditorClass } from "./editor";
import { whenHaLitReady } from "./lit";

const CARD_VERSION = "2.0.5";

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

console.info(
  `%c PASSABLE-MEDIA-PLAYER-CARD %c v${CARD_VERSION} IS LOADED `,
  "color: white; background: #0284c7; font-weight: bold; padding: 2px 6px; border-radius: 4px 0 0 4px;",
  "color: #0284c7; background: #e0f2fe; font-weight: bold; padding: 2px 6px; border-radius: 0 4px 4px 0;"
);

const CARD_ALIASES = [
  "passable-media-player-card",
  "passable-multi-media-player-card",
  "passable-massive-media-player-card",
  "passable-chip-media-player-group-card",
  "mediocre-media-player-card",
  "mediocre-multi-media-player-card",
  "mediocre-massive-media-player-card",
  "mediocre-chip-media-player-group-card",
];

const EDITOR_ALIASES = [
  "passable-media-player-card-editor",
  "passable-multi-media-player-card-editor",
  "passable-massive-media-player-card-editor",
];

whenHaLitReady((lit) => {
  const CardClass = createPassableMediaPlayerCardClass(lit);
  const EditorClass = createPassableMediaPlayerCardEditorClass(lit);

  for (const tag of EDITOR_ALIASES) {
    if (!customElements.get(tag)) {
      customElements.define(tag, class extends EditorClass {});
    }
  }

  for (const tag of CARD_ALIASES) {
    if (!customElements.get(tag)) {
      customElements.define(tag, class extends CardClass {});
    }
  }
});

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "passable-media-player-card")) {
  window.customCards.push({
    type: "passable-media-player-card",
    name: "Passable Media Player Card",
    preview: true,
    description:
      "Native Lit Material 3 Expressive media player card with Music Assistant, mass_queue, inline Sonos quick-linking, group volume mixer, and device-scoped EQ settings.",
    documentationURL: "https://github.com/GBear09/passable-media-player-card",
  });
}
if (!window.customCards.some((c) => c.type === "passable-multi-media-player-card")) {
  window.customCards.push({
    type: "passable-multi-media-player-card",
    name: "Passable Multi Media Player Card",
    preview: true,
    description:
      "Multi-room Hub alias for Passable Media Player Card with inline Sonos speaker linking.",
    documentationURL: "https://github.com/GBear09/passable-media-player-card",
  });
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import type { HaLitBundle } from "./lit";
import { HomeAssistant, PassableMediaPlayerCardConfig, RoomPlayerConfig } from "./types";

export function createPassableMediaPlayerCardEditorClass(lit: HaLitBundle): any {
  const { LitElement, html, css } = lit;

  return class PassableMediaPlayerCardEditor extends LitElement {
    static get properties() {
      return {
        hass: { type: Object },
        config: { type: Object },
      };
    }

    declare hass?: HomeAssistant;
    declare config: PassableMediaPlayerCardConfig;

    constructor() {
      super();
      this.config = {};
    }

    setConfig(config: PassableMediaPlayerCardConfig): void {
      this.config = { ...config };
    }

    _emit(next: PassableMediaPlayerCardConfig): void {
      this.config = next;
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          detail: { config: next },
          bubbles: true,
          composed: true,
        })
      );
    }

    _updateField(key: string, value: unknown): void {
      const next: Record<string, unknown> = { ...this.config };
      if (value === "" || value === undefined || value === null) {
        delete next[key];
      } else {
        next[key] = value;
      }
      this._emit(next as PassableMediaPlayerCardConfig);
    }

    _updateOption(key: string, value: unknown): void {
      const opts: Record<string, unknown> = { ...(this.config.options || {}) };
      if (value === "" || value === undefined || value === null) {
        delete opts[key];
      } else {
        opts[key] = value;
      }
      this._updateField("options", opts);
    }

    _getRoomsList(): RoomPlayerConfig[] {
      const raw = Array.isArray(this.config.media_players) ? this.config.media_players : [];
      return raw.map((item) =>
        typeof item === "string" ? { entity_id: item, can_be_grouped: true } : { ...item }
      );
    }

    _setRoomsList(rooms: RoomPlayerConfig[]): void {
      this._updateField("media_players", rooms);
    }

    render(): unknown {
      if (!this.hass || !this.config) return html``;
      const c = this.config;
      const opts = c.options || {};
      const rooms = this._getRoomsList();

      return html`
        <div class="editor-container">
          <details class="section-card" open>
            <summary class="section-header">Layout &amp; Player</summary>
            <div class="section-content">
              <div class="grid-2">
                <div class="field-col">
                  <label class="field-label">Layout Mode</label>
                  <select
                    class="input-select"
                    .value=${c.layout || "auto"}
                    @change=${(ev: Event) =>
                      this._updateField("layout", (ev.target as HTMLSelectElement).value)}
                  >
                    <option value="auto">Auto (Detect from Config)</option>
                    <option value="hub">Hub (Multi-Room)</option>
                    <option value="compact">Compact (Room / TV)</option>
                    <option value="mini">Mini Strip</option>
                  </select>
                </div>
                <div class="field-col">
                  <label class="field-label">Card Mode (Hub)</label>
                  <select
                    class="input-select"
                    .value=${c.mode || "card"}
                    @change=${(ev: Event) =>
                      this._updateField("mode", (ev.target as HTMLSelectElement).value)}
                  >
                    <option value="card">Card</option>
                    <option value="panel">Panel</option>
                    <option value="in-card">In-Card</option>
                  </select>
                </div>
              </div>

              <ha-selector
                .hass=${this.hass}
                .selector=${{ entity: { domain: "media_player" } }}
                .value=${c.entity_id || c.entity || ""}
                .label=${"Primary Media Player"}
                @value-changed=${(ev: CustomEvent) =>
                  this._updateField("entity_id", ev.detail?.value)}
              ></ha-selector>

              <div class="grid-2">
                <div class="field-col">
                  <label class="field-label">Custom Name (Optional)</label>
                  <input
                    class="input-text"
                    type="text"
                    .value=${c.name || ""}
                    placeholder="Auto from entity"
                    @change=${(ev: Event) =>
                      this._updateField("name", (ev.target as HTMLInputElement).value)}
                  />
                </div>
                <div class="field-col">
                  <label class="field-label">Height (Hub)</label>
                  <input
                    class="input-text"
                    type="text"
                    .value=${c.height ? String(c.height) : ""}
                    placeholder="700px"
                    @change=${(ev: Event) =>
                      this._updateField("height", (ev.target as HTMLInputElement).value)}
                  />
                </div>
              </div>

              <div class="toggle-row">
                <span>Dynamic Album Art Colors</span>
                <ha-switch
                  .checked=${c.use_art_colors !== false}
                  @change=${(ev: Event) =>
                    this._updateField("use_art_colors", (ev.target as HTMLInputElement).checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Tap Artwork Opens Popup (Compact / Mini)</span>
                <ha-switch
                  .checked=${c.tap_opens_popup === true}
                  @change=${(ev: Event) =>
                    this._updateField("tap_opens_popup", (ev.target as HTMLInputElement).checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Show Volume Step Buttons (− / +)</span>
                <ha-switch
                  .checked=${opts.show_volume_step_buttons === true}
                  @change=${(ev: Event) =>
                    this._updateOption(
                      "show_volume_step_buttons",
                      (ev.target as HTMLInputElement).checked
                    )}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Always Show Power Button</span>
                <ha-switch
                  .checked=${opts.always_show_power_button === true}
                  @change=${(ev: Event) =>
                    this._updateOption(
                      "always_show_power_button",
                      (ev.target as HTMLInputElement).checked
                    )}
                ></ha-switch>
              </div>
            </div>
          </details>

          <details class="section-card">
            <summary class="section-header">Behavior &amp; Filtering</summary>
            <div class="section-content">
              <div class="field-col">
                <label class="field-label">Active Player Detection</label>
                <select
                  class="input-select"
                  .value=${opts.player_is_active_when || "playing"}
                  @change=${(ev: Event) =>
                    this._updateOption(
                      "player_is_active_when",
                      (ev.target as HTMLSelectElement).value
                    )}
                >
                  <option value="playing">Playing Only</option>
                  <option value="playing_or_paused">Playing or Paused</option>
                </select>
              </div>

              <div class="toggle-row">
                <span>Disable Auto Room Focus Switching</span>
                <ha-switch
                  .checked=${c.disable_player_focus_switching === true}
                  @change=${(ev: Event) =>
                    this._updateField(
                      "disable_player_focus_switching",
                      (ev.target as HTMLInputElement).checked
                    )}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Hide When Off (Compact)</span>
                <ha-switch
                  .checked=${opts.hide_when_off === true}
                  @change=${(ev: Event) =>
                    this._updateOption("hide_when_off", (ev.target as HTMLInputElement).checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Hide When Group Child (Compact)</span>
                <ha-switch
                  .checked=${opts.hide_when_group_child === true}
                  @change=${(ev: Event) =>
                    this._updateOption(
                      "hide_when_group_child",
                      (ev.target as HTMLInputElement).checked
                    )}
                ></ha-switch>
              </div>

              <ha-selector
                .hass=${this.hass}
                .selector=${{ entity: { domain: "media_player" } }}
                .value=${c.ma_entity_id || ""}
                .label=${"Music Assistant Override (Auto-discovered by default)"}
                @value-changed=${(ev: CustomEvent) =>
                  this._updateField("ma_entity_id", ev.detail?.value)}
              ></ha-selector>
            </div>
          </details>

          <details class="section-card">
            <summary class="section-header">Multi-Room Speakers (${rooms.length})</summary>
            <div class="section-content">
              ${rooms.map(
                (room, idx) => html`
                  <div class="room-item">
                    <div class="grid-2">
                      <div class="field-col">
                        <label class="field-label">Entity</label>
                        <input
                          class="input-text"
                          type="text"
                          .value=${room.entity_id || ""}
                          @change=${(ev: Event) => {
                            const next = [...rooms];
                            next[idx] = { ...room, entity_id: (ev.target as HTMLInputElement).value };
                            this._setRoomsList(next);
                          }}
                        />
                      </div>
                      <div class="field-col">
                        <label class="field-label">Label</label>
                        <input
                          class="input-text"
                          type="text"
                          .value=${room.name || ""}
                          placeholder="Auto"
                          @change=${(ev: Event) => {
                            const next = [...rooms];
                            next[idx] = { ...room, name: (ev.target as HTMLInputElement).value };
                            this._setRoomsList(next);
                          }}
                        />
                      </div>
                    </div>
                    <div class="toggle-row">
                      <span>Can Be Grouped</span>
                      <div style="display:flex;align-items:center;gap:8px;">
                        <ha-switch
                          .checked=${room.can_be_grouped !== false}
                          @change=${(ev: Event) => {
                            const next = [...rooms];
                            next[idx] = {
                              ...room,
                              can_be_grouped: (ev.target as HTMLInputElement).checked,
                            };
                            this._setRoomsList(next);
                          }}
                        ></ha-switch>
                        <button
                          type="button"
                          class="remove-btn"
                          @click=${() => {
                            const next = rooms.filter((_, i) => i !== idx);
                            this._setRoomsList(next);
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                `
              )}

              <ha-selector
                .hass=${this.hass}
                .selector=${{ entity: { domain: "media_player" } }}
                .value=${""}
                .label=${"Add Room Speaker"}
                @value-changed=${(ev: CustomEvent) => {
                  const eid = ev.detail?.value;
                  if (!eid) return;
                  if (rooms.some((r) => r.entity_id === eid)) return;
                  this._setRoomsList([...rooms, { entity_id: eid, can_be_grouped: true }]);
                }}
              ></ha-selector>
            </div>
          </details>
        </div>
      `;
    }

    static get styles() {
      return css`
        :host {
          font-family: var(--ha-font-family-body, var(--font-family, inherit));
          --m3-surface: var(--md-sys-color-surface-container, rgba(128, 128, 128, 0.08));
          --m3-on-surface: var(--md-sys-color-on-surface, var(--primary-text-color));
          --m3-on-surface-variant: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
          --m3-outline-variant: var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));
          --m3-primary: var(--md-sys-color-primary, var(--primary-color, #0284c7));
          --m3-radius-lg: var(--md-sys-shape-corner-large, 16px);
          --m3-focus-ring: var(--wa-focus-ring, 3px solid var(--md-sys-color-secondary, var(--m3-primary)));
        }
        select:focus-visible,
        input:focus-visible,
        summary:focus-visible,
        button:focus-visible {
          outline: var(--m3-focus-ring);
          outline-offset: 2px;
        }
        .editor-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 8px 0;
          color: var(--m3-on-surface);
        }
        .section-card {
          border: 1px solid var(--m3-outline-variant);
          border-radius: var(--m3-radius-lg);
          background: var(--m3-surface);
          overflow: hidden;
        }
        .section-header {
          padding: 12px 14px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          color: var(--m3-on-surface);
        }
        .section-content {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-top: 1px solid var(--m3-outline-variant);
        }
        .grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .field-col {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .field-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--m3-on-surface-variant);
        }
        .input-select,
        .input-text {
          min-height: 40px;
          padding: 8px 10px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          border: 1px solid var(--md-sys-color-outline, var(--m3-outline-variant));
          background: transparent;
          color: var(--m3-on-surface);
          font-family: inherit;
          box-sizing: border-box;
        }
        .toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 500;
          gap: 8px;
        }
        .room-item {
          padding: 10px;
          border: 1px solid var(--m3-outline-variant);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .remove-btn {
          border: 1px solid var(--m3-outline-variant);
          background: transparent;
          color: var(--error-color, #dc2626);
          border-radius: 9999px;
          padding: 4px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `;
    }
  };
}

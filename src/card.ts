/* eslint-disable @typescript-eslint/no-explicit-any */
import { extractArtworkPalette, paletteToInlineStyle } from "./artwork-palette";
import {
  formatSpeakerSettingLabel,
  getNormalizedRooms,
  getPlaybackPosition,
  getSpeakerSettingsEntities,
  resolveCardLayout,
  resolveGroupablePeers,
  resolvePlayerModel,
  selectActiveRoom,
} from "./discovery";
import type { HaLitBundle } from "./lit";
import {
  browseHaMedia,
  clearMassPlaylist,
  clearMassQueueFromHere,
  downloadAndEncodeMassImage,
  fetchMassFavorites,
  fetchMassQueueItems,
  fetchMassRecommendations,
  filterOutSeedTrack,
  getMassQueueInfo,
  getMassTransferTargets,
  getSimilarArtists,
  getSimilarTracks,
  hasMassQueueDomain,
  hasMassQueueService,
  invalidateWsCache,
  joinAllSpeakers,
  moveMassQueueItemNext,
  playMassMedia,
  playMassQueueItem,
  playMassTracksProgressive,
  removeMassQueueItem,
  resolveArtistUri,
  resolveCurrentTrackUri,
  searchMass,
  setMassAutoplay,
  setMassCrossfade,
  setSpeakerVolume,
  startRadioMix,
  toggleSpeakerGroupMember,
  transferMaQueue,
  unfavoriteCurrentMassItem,
  unjoinAllPeers,
} from "./mass-client";
import { buildCardStyles } from "./styles";
import {
  ArtworkPalette,
  CompactDrawer,
  GroupablePeer,
  HaBrowseItem,
  HomeAssistant,
  HubTab,
  MaEnqueueMode,
  MaFilterType,
  MassMediaItem,
  MassQueueInfo,
  MassRecommendationFolder,
  MassSimilarArtist,
  MassTrackItem,
  MediaPlayerFeature,
  NormalizedRoomConfig,
  PassableMediaPlayerCardConfig,
  QueueItem,
  ResolvedLayout,
  ResolvedPlayerModel,
} from "./types";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}

export function createPassableMediaPlayerCardClass(lit: HaLitBundle): any {
  const { LitElement, html, css } = lit;

  return class PassableMediaPlayerCard extends LitElement {
    static get properties() {
      return {
        hass: { type: Object },
        config: { type: Object },
        _activeEntityId: { state: true },
        _isDesktop: { state: true },
        _hubTab: { state: true },
        _mobileTab: { state: true },
        _compactDrawer: { state: true },
        _mixerOpen: { state: true },
        _linkVolumes: { state: true },
        _roomSwitcherOpen: { state: true },
        _transferOpen: { state: true },
        _settingsOpen: { state: true },
        _discoverOpen: { state: true },
        _discoverTab: { state: true },
        _popupOpen: { state: true },
        _artworkPalette: { state: true },
        _busyPeers: { state: true },
        _dragValues: { state: true },
        _optStates: { state: true },
        _nowTick: { state: true },
        _queueItems: { state: true },
        _queueLoading: { state: true },
        _queueError: { state: true },
        _armedClear: { state: true },
        _maQueueInfo: { state: true },
        _searchQuery: { state: true },
        _searchSource: { state: true },
        _searchFilter: { state: true },
        _enqueueMode: { state: true },
        _searchResults: { state: true },
        _recFolders: { state: true },
        _searchLoading: { state: true },
        _browseHistory: { state: true },
        _browseItems: { state: true },
        _browseLoading: { state: true },
        _similarTracks: { state: true },
        _similarArtists: { state: true },
        _discoverLoading: { state: true },
        _discoverError: { state: true },
        _favoriteOverrides: { state: true },
        _currentTrackFavorited: { state: true },
        _toastMessage: { state: true },
        _toastVisible: { state: true },
      };
    }

    static get styles() {
      return buildCardStyles(css);
    }

    static getConfigElement() {
      return document.createElement("passable-media-player-card-editor");
    }

    static getStubConfig(hass?: HomeAssistant): PassableMediaPlayerCardConfig {
      const players = hass?.states
        ? Object.keys(hass.states).filter((k) => k.startsWith("media_player."))
        : [];
      return {
        type: "custom:passable-media-player-card",
        layout: "compact",
        entity_id: players[0] || "",
        use_art_colors: true,
      };
    }

    declare hass?: HomeAssistant;
    declare config?: PassableMediaPlayerCardConfig;

    declare _activeEntityId: string;
    declare _isDesktop: boolean;
    declare _hubTab: HubTab;
    declare _mobileTab: HubTab;
    declare _compactDrawer: CompactDrawer;
    declare _mixerOpen: boolean;
    declare _linkVolumes: boolean;
    declare _roomSwitcherOpen: boolean;
    declare _transferOpen: boolean;
    declare _settingsOpen: boolean;
    declare _discoverOpen: boolean;
    declare _discoverTab: "tracks" | "artists";
    declare _popupOpen: boolean;
    declare _artworkPalette: ArtworkPalette | null;
    declare _busyPeers: Record<string, boolean>;
    declare _dragValues: Record<string, number>;
    declare _optStates: Record<string, string>;
    declare _nowTick: number;
    declare _queueItems: QueueItem[];
    declare _queueLoading: boolean;
    declare _queueError: string;
    declare _armedClear: boolean;
    declare _maQueueInfo: MassQueueInfo | null;
    declare _searchQuery: string;
    declare _searchSource: "favorites" | "for-you";
    declare _searchFilter: MaFilterType;
    declare _enqueueMode: MaEnqueueMode;
    declare _searchResults: MassMediaItem[];
    declare _recFolders: MassRecommendationFolder[];
    declare _searchLoading: boolean;
    declare _browseHistory: HaBrowseItem[];
    declare _browseItems: HaBrowseItem[];
    declare _browseLoading: boolean;
    declare _similarTracks: MassTrackItem[];
    declare _similarArtists: MassSimilarArtist[];
    declare _discoverLoading: boolean;
    declare _discoverError: string;
    declare _favoriteOverrides: Record<string, boolean>;
    declare _currentTrackFavorited: boolean | null;
    declare _toastMessage: string;
    declare _toastVisible: boolean;

    declare _lastInteractionTs: number;
    declare _focusPinned: boolean;
    declare _lastActiveState: string;
    declare _lastArtKey: string;
    declare _lastQueueKey: string;
    declare _lastFavLookupKey: string;
    declare _lastSearchKey: string;
    declare _lastBrowseKey: string;
    declare _searchTimer: number | null;
    declare _toastTimer: number | null;
    declare _clearArmTimer: number | null;
    declare _favRefreshTimer: number | null;
    declare _tickTimer: number | null;
    declare _resizeObserver: ResizeObserver | null;
    declare _onKeyDown: (ev: KeyboardEvent) => void;

    constructor() {
      super();
      // Initialize reactive state via prototype setters (never ES2022 class fields,
      // which shadow LitElement's static get properties() accessors).
      this._activeEntityId = "";
      this._isDesktop = false;
      this._hubTab = "queue";
      this._mobileTab = "now";
      this._compactDrawer = "";
      this._mixerOpen = false;
      this._linkVolumes = true;
      this._roomSwitcherOpen = false;
      this._transferOpen = false;
      this._settingsOpen = false;
      this._discoverOpen = false;
      this._discoverTab = "tracks";
      this._popupOpen = false;
      this._artworkPalette = null;
      this._busyPeers = {};
      this._dragValues = {};
      this._optStates = {};
      this._nowTick = 0;
      this._queueItems = [];
      this._queueLoading = false;
      this._queueError = "";
      this._armedClear = false;
      this._maQueueInfo = null;
      this._searchQuery = "";
      this._searchSource = "favorites";
      this._searchFilter = "all";
      this._enqueueMode = "play";
      this._searchResults = [];
      this._recFolders = [];
      this._searchLoading = false;
      this._browseHistory = [];
      this._browseItems = [];
      this._browseLoading = false;
      this._similarTracks = [];
      this._similarArtists = [];
      this._discoverLoading = false;
      this._discoverError = "";
      this._favoriteOverrides = {};
      this._currentTrackFavorited = null;
      this._toastMessage = "";
      this._toastVisible = false;

      this._lastInteractionTs = 0;
      this._focusPinned = false;
      this._lastActiveState = "";
      this._lastArtKey = "";
      this._lastQueueKey = "";
      this._lastFavLookupKey = "";
      this._lastSearchKey = "";
      this._lastBrowseKey = "";
      this._searchTimer = null;
      this._toastTimer = null;
      this._clearArmTimer = null;
      this._favRefreshTimer = null;
      this._tickTimer = null;
      this._resizeObserver = null;
      this._onKeyDown = (ev: KeyboardEvent) => {
        if (ev.key === "Escape") {
          if (this._settingsOpen) {
            ev.stopPropagation();
            this._settingsOpen = false;
          } else if (this._discoverOpen) {
            ev.stopPropagation();
            this._discoverOpen = false;
          } else if (this._transferOpen) {
            ev.stopPropagation();
            this._transferOpen = false;
          } else if (this._roomSwitcherOpen) {
            ev.stopPropagation();
            this._roomSwitcherOpen = false;
          } else if (this._popupOpen) {
            ev.stopPropagation();
            this._popupOpen = false;
          }
        }
      };
    }

    setConfig(config: PassableMediaPlayerCardConfig): void {
      if (!config) throw new Error("Invalid Passable Media Player Card configuration.");
      const rooms = getNormalizedRooms(config);
      if (rooms.length === 0) {
        throw new Error("You need to define an entity_id or media_players list.");
      }
      this.config = {
        use_art_colors: true,
        mode: "card",
        ...config,
      };
      const defaultTab = String(config.options?.default_tab || "queue");
      if (defaultTab === "search" || defaultTab === "browse" || defaultTab === "queue" || defaultTab === "rooms") {
        this._hubTab = defaultTab;
      } else if (defaultTab === "media-browser") {
        this._hubTab = "browse";
      } else if (defaultTab === "speaker-grouping") {
        this._hubTab = "rooms";
      } else {
        this._hubTab = "queue";
      }
      if (!this._activeEntityId || !rooms.some((r) => r.entity_id === this._activeEntityId)) {
        this._activeEntityId = rooms[0].entity_id;
      }
    }

    _getLayout(): ResolvedLayout {
      return this.config ? resolveCardLayout(this.config) : "compact";
    }

    getCardSize(): number {
      const layout = this._getLayout();
      if (layout === "hub") return 8;
      if (layout === "mini") return 1;
      return 2;
    }

    getGridOptions() {
      const layout = this._getLayout();
      if (layout === "hub") return { columns: 12, min_columns: 6, rows: "auto", min_rows: 4 };
      if (layout === "mini") return { columns: 6, min_columns: 3, rows: "auto", min_rows: 1 };
      return { columns: 12, min_columns: 6, rows: "auto", min_rows: 2 };
    }

    connectedCallback(): void {
      super.connectedCallback();
      window.addEventListener("keydown", this._onKeyDown);
      this._setupResizeObserver();
      this._syncProgressTicker();
    }

    disconnectedCallback(): void {
      super.disconnectedCallback();
      window.removeEventListener("keydown", this._onKeyDown);
      this._resizeObserver?.disconnect();
      this._resizeObserver = null;
      if (this._tickTimer !== null) {
        clearInterval(this._tickTimer);
        this._tickTimer = null;
      }
      if (this._searchTimer !== null) clearTimeout(this._searchTimer);
      if (this._toastTimer !== null) clearTimeout(this._toastTimer);
      if (this._clearArmTimer !== null) clearTimeout(this._clearArmTimer);
      if (this._favRefreshTimer !== null) clearTimeout(this._favRefreshTimer);
    }

    _setupResizeObserver(): void {
      if (typeof ResizeObserver === "undefined" || this._resizeObserver) return;
      this._resizeObserver = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect?.width ?? 0;
        if (width > 0) {
          const next = width > 760;
          if (next !== this._isDesktop) {
            this._isDesktop = next;
          }
        }
      });
      this._resizeObserver.observe(this as unknown as Element);
    }

    _syncProgressTicker(): void {
      const active = this._getActiveModel();
      const shouldTick = Boolean(active?.isPlaying && active.duration > 0);
      if (shouldTick && this._tickTimer === null) {
        this._tickTimer = window.setInterval(() => {
          this._nowTick = Date.now();
        }, 1000);
      } else if (!shouldTick && this._tickTimer !== null) {
        clearInterval(this._tickTimer);
        this._tickTimer = null;
      }
    }

    updated(changed: Map<string, unknown>): void {
      if (!this.config || !this.hass) return;

      // Active room auto-focus switching (pins focus once user interacts or speaker pauses)
      if (changed.has("hass") || changed.has("config")) {
        const rooms = getNormalizedRooms(this.config);
        const curState = this.hass.states?.[this._activeEntityId]?.state || "";
        if (this._lastActiveState === "playing" && curState === "paused") {
          this._focusPinned = true;
        }
        if (rooms.length > 1 && !this.config.disable_player_focus_switching && !this._focusPinned) {
          const nextId = selectActiveRoom(this.hass, rooms, this.config, this._activeEntityId);
          if (nextId && nextId !== this._activeEntityId) {
            this._setActiveEntity(nextId, false);
          }
        }
        this._lastActiveState = this.hass.states?.[this._activeEntityId]?.state || "";
        // Clear optimistic overrides once HA state catches up
        if (Object.keys(this._optStates).length > 0 && this.hass.states) {
          const nextOpt = { ...this._optStates };
          let dirty = false;
          for (const [eid, val] of Object.entries(nextOpt)) {
            if (this.hass.states[eid]?.state === val) {
              delete nextOpt[eid];
              dirty = true;
            }
          }
          if (dirty) this._optStates = nextOpt;
        }
      }

      const model = this._getActiveModel();
      this._syncProgressTicker();
      this._syncArtworkPalette(model);
      this._syncActiveDataLoads(model);
      this._bindPopupDragListeners();
    }

    _closePopupKind(kind: string): void {
      if (kind === "roomSwitcher") this._roomSwitcherOpen = false;
      else if (kind === "transfer") this._transferOpen = false;
      else if (kind === "settings") this._settingsOpen = false;
      else if (kind === "discover") this._discoverOpen = false;
      else if (kind === "full") this._popupOpen = false;
    }

    _bindPopupDragListeners(): void {
      const overlays = this.shadowRoot?.querySelectorAll(".popup-overlay") as NodeListOf<HTMLElement> | undefined;
      if (!overlays || overlays.length === 0) return;

      overlays.forEach((overlay) => {
        if ((overlay as any).__mpDragBound) return;
        (overlay as any).__mpDragBound = true;

        const kind = overlay.dataset.popupKind || "";
        const contentEl = overlay.querySelector(".popup-content") as HTMLElement | null;

        let dragStartY: number | null = null;
        let dragStartX: number | null = null;
        let dragStartTime = 0;
        let dragCurrentY = 0;
        let dragFromHandle = false;
        let isDragging = false;
        let resetTimer: number | null = null;

        if (!contentEl) {
          overlay.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
          overlay.addEventListener("touchmove", (e) => e.stopPropagation(), { passive: true });
          overlay.addEventListener("touchend", (e) => e.stopPropagation(), { passive: true });
          overlay.addEventListener("touchcancel", (e) => e.stopPropagation(), { passive: true });
          return;
        }

        const isBlockedInteractiveTarget = (ev: Event): boolean => {
          const path = ev.composedPath ? ev.composedPath() : [];
          for (const node of path) {
            if (node === contentEl) break;
            if (!(node instanceof HTMLElement)) continue;
            const tag = node.tagName;
            if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "A") {
              return true;
            }
            if (
              node.classList?.contains("close-button") ||
              node.classList?.contains("dimmer-range") ||
              node.classList?.contains("slider-track") ||
              node.getAttribute("role") === "slider"
            ) {
              return true;
            }
          }
          return false;
        };

        const isHandleTarget = (ev: TouchEvent): boolean => {
          const path = ev.composedPath ? ev.composedPath() : [];
          for (const node of path) {
            if (node === contentEl) break;
            if (
              node instanceof HTMLElement &&
              (node.classList?.contains("drag-handle") || node.classList?.contains("popup-header"))
            ) {
              return true;
            }
          }
          const touch = ev.touches[0];
          if (touch) {
            const top = contentEl.getBoundingClientRect().top;
            if (touch.clientY - top <= 44) return true;
          }
          return false;
        };

        const isAtScrollTop = (ev: Event): boolean => {
          const path = ev.composedPath ? ev.composedPath() : [];
          for (const node of path) {
            if (node === contentEl) break;
            if (node instanceof HTMLElement) {
              const st = node.scrollTop;
              if (typeof st === "number" && st > 1) return false;
            }
          }
          const body = contentEl.querySelector(".popup-body") as HTMLElement | null;
          if (body && body.scrollTop > 1) return false;
          return true;
        };

        const finishDrag = (e: TouchEvent) => {
          e.stopPropagation();
          if (dragStartY === null) return;
          const dy = dragCurrentY;
          const dt = Math.max(1, Date.now() - dragStartTime);
          const vy = dy / dt;
          const wasDragging = isDragging;

          dragStartY = null;
          dragStartX = null;
          dragCurrentY = 0;
          dragFromHandle = false;
          isDragging = false;

          if (!wasDragging) return;

          if (resetTimer !== null) {
            clearTimeout(resetTimer);
            resetTimer = null;
          }

          if (dy > 80 || vy > 0.45) {
            contentEl.style.transition = "transform 180ms cubic-bezier(0.32, 0, 0.67, 0)";
            contentEl.style.transform = "translateY(100%)";
            overlay.style.transition = "opacity 180ms ease-out";
            overlay.style.opacity = "0";
            window.setTimeout(() => {
              if (overlay.isConnected) this._closePopupKind(kind);
            }, 175);
          } else {
            contentEl.style.transition = "transform 240ms cubic-bezier(0.32, 1.15, 0.3, 1)";
            contentEl.style.transform = "translateY(0px)";
            overlay.style.transition = "opacity 200ms ease-out";
            overlay.style.opacity = "1";
            resetTimer = window.setTimeout(() => {
              contentEl.style.transition = "";
              overlay.style.transition = "";
              resetTimer = null;
            }, 250);
          }
        };

        overlay.addEventListener(
          "touchstart",
          (e: TouchEvent) => {
            e.stopPropagation();
            if (e.touches.length !== 1) return;
            const path = e.composedPath ? e.composedPath() : [];
            if (!path.includes(contentEl)) return;
            if (isBlockedInteractiveTarget(e)) return;
            const handle = isHandleTarget(e);
            if (!handle && !isAtScrollTop(e)) return;
            if (resetTimer !== null) {
              clearTimeout(resetTimer);
              resetTimer = null;
            }
            dragStartY = e.touches[0].clientY;
            dragStartX = e.touches[0].clientX;
            dragStartTime = Date.now();
            dragCurrentY = 0;
            dragFromHandle = handle;
            isDragging = false;
          },
          { passive: true }
        );

        overlay.addEventListener(
          "touchmove",
          (e: TouchEvent) => {
            e.stopPropagation();
            if (dragStartY === null || dragStartX === null || e.touches.length !== 1) return;
            const dy = e.touches[0].clientY - dragStartY;
            const dx = e.touches[0].clientX - dragStartX;

            if (!isDragging) {
              if (dy < 0) {
                dragStartY = null;
                return;
              }
              const threshold = dragFromHandle ? 6 : 12;
              const ratio = dragFromHandle ? 1.0 : 1.3;
              if (dy > threshold && dy > Math.abs(dx) * ratio) {
                if (!dragFromHandle && !isAtScrollTop(e)) {
                  dragStartY = null;
                  return;
                }
                isDragging = true;
                contentEl.style.animation = "none";
                overlay.style.animation = "none";
              } else if (Math.abs(dx) > 16) {
                dragStartY = null;
                return;
              } else {
                return;
              }
            }

            if (e.cancelable) e.preventDefault();
            const clamped = Math.max(0, dy);
            dragCurrentY = clamped;
            contentEl.style.transition = "none";
            contentEl.style.transform = `translateY(${clamped}px)`;
            overlay.style.transition = "none";
            overlay.style.opacity = String(Math.max(0.15, 1 - clamped / 420));
          },
          { passive: false }
        );

        overlay.addEventListener("touchend", finishDrag, { passive: true });
        overlay.addEventListener("touchcancel", finishDrag, { passive: true });
      });
    }

    _getActiveModel(): ResolvedPlayerModel | null {
      if (!this.config) return null;
      const rooms = getNormalizedRooms(this.config);
      if (rooms.length === 0) return null;
      const entry = rooms.find((r) => r.entity_id === this._activeEntityId) || rooms[0];
      return resolvePlayerModel(this.hass, entry);
    }

    _syncArtworkPalette(model: ResolvedPlayerModel | null): void {
      const enabled = this.config?.use_art_colors !== false;
      const dark = this.hass?.themes?.darkMode !== false;
      const url = enabled && model?.artworkUrl ? model.artworkUrl : "";
      const key = `${dark ? "d" : "l"}:${url}`;
      if (key === this._lastArtKey) return;
      this._lastArtKey = key;
      if (!url) {
        this._artworkPalette = null;
        return;
      }
      extractArtworkPalette(
        url,
        dark,
        (palette) => {
          if (this._lastArtKey === key) {
            this._artworkPalette = palette;
          }
        },
        (srcUrl) =>
          this.hass && hasMassQueueDomain(this.hass)
            ? downloadAndEncodeMassImage(this.hass, srcUrl)
            : Promise.resolve(null)
      );
    }

    _syncActiveDataLoads(model: ResolvedPlayerModel | null): void {
      if (!model || !this.hass) return;
      const layout = this._getLayout();

      const queueVisible =
        (layout === "hub" && ((this._isDesktop && this._hubTab === "queue") || (!this._isDesktop && this._mobileTab === "queue"))) ||
        (layout === "compact" && this._compactDrawer === "queue");

      let queueTriggered = false;
      if (queueVisible && model.isMass && model.maEntityId && hasMassQueueService(this.hass, "get_queue_items")) {
        const key = `${model.maEntityId}|${model.rawTitle}|${model.maState?.attributes?.media_content_id || ""}`;
        if (key !== this._lastQueueKey) {
          this._lastQueueKey = key;
          queueTriggered = true;
          void this._loadQueue(model, false);
        }
      }

      if (model.isMass && model.maEntityId && model.isMaTrackSynced && hasMassQueueService(this.hass, "get_queue_items")) {
        const favKey = `${model.maEntityId}|${model.rawTitle}|${model.maState?.attributes?.media_content_id || ""}`;
        if (favKey !== this._lastFavLookupKey) {
          this._lastFavLookupKey = favKey;
          this._currentTrackFavorited = null;
          if (!queueTriggered) {
            void this._loadFavoriteStatus(model, favKey);
          }
        }
      }

      const searchVisible =
        (layout === "hub" && ((this._isDesktop && this._hubTab === "search") || (!this._isDesktop && this._mobileTab === "search"))) ||
        (layout === "compact" && this._compactDrawer === "search");

      if (searchVisible && model.isMass && model.maEntityId) {
        const key = `${model.maEntityId}|${this._searchSource}|${this._searchFilter}|${this._searchQuery.trim()}`;
        if (key !== this._lastSearchKey) {
          this._lastSearchKey = key;
          void this._loadSearch(model);
        }
      }

      const browseVisible =
        (layout === "hub" && ((this._isDesktop && this._hubTab === "browse") || (!this._isDesktop && this._mobileTab === "browse"))) ||
        (layout === "compact" && this._compactDrawer === "browse");

      if (browseVisible && model.browserEntityId) {
        const top = this._browseHistory[this._browseHistory.length - 1];
        const key = `${model.browserEntityId}|${top?.media_content_type || ""}|${top?.media_content_id || ""}`;
        if (key !== this._lastBrowseKey) {
          this._lastBrowseKey = key;
          void this._loadBrowse(model, top || null);
        }
      }
    }

    async _loadQueue(model: ResolvedPlayerModel, force: boolean): Promise<void> {
      if (!this.hass || !model.maEntityId) return;
      this._queueLoading = true;
      this._queueError = "";
      try {
        this._queueItems = await fetchMassQueueItems(
          this.hass,
          model.maEntityId,
          model.rawTitle,
          model.rawArtist,
          force
        );
        const playing = this._queueItems.find((q) => q.isPlaying);
        if (typeof playing?.favorite === "boolean") {
          this._currentTrackFavorited = playing.favorite;
        }
      } catch (err) {
        this._queueError = err instanceof Error ? err.message : "Failed to load queue";
      } finally {
        this._queueLoading = false;
      }
    }

    async _loadFavoriteStatus(model: ResolvedPlayerModel, expectedKey: string): Promise<void> {
      if (!this.hass || !model.maEntityId) return;
      try {
        const items = await fetchMassQueueItems(
          this.hass,
          model.maEntityId,
          model.rawTitle,
          model.rawArtist,
          false
        );
        if (this._lastFavLookupKey !== expectedKey) return;
        const playing = items.find((q) => q.isPlaying);
        this._currentTrackFavorited = typeof playing?.favorite === "boolean" ? playing.favorite : null;
      } catch {
        // Ignore silent favorite status lookup failures
      }
    }

    async _loadSearch(model: ResolvedPlayerModel): Promise<void> {
      if (!this.hass || !model.maEntityId) return;
      this._searchLoading = true;
      try {
        const q = this._searchQuery.trim();
        if (q) {
          this._searchResults = await searchMass(this.hass, model.maEntityId, q, this._searchFilter);
        } else if (this._searchSource === "for-you") {
          this._recFolders = await fetchMassRecommendations(this.hass, model.maEntityId);
        } else {
          this._searchResults = await fetchMassFavorites(this.hass, model.maEntityId, this._searchFilter);
        }
      } catch {
        this._searchResults = [];
      } finally {
        this._searchLoading = false;
      }
    }

    async _loadBrowse(model: ResolvedPlayerModel, node: HaBrowseItem | null): Promise<void> {
      if (!this.hass || !model.browserEntityId) return;
      this._browseLoading = true;
      try {
        const res = await browseHaMedia(
          this.hass,
          model.browserEntityId,
          node?.media_content_type,
          node?.media_content_id
        );
        this._browseItems = Array.isArray(res?.children) ? res!.children : [];
      } catch {
        this._browseItems = [];
      } finally {
        this._browseLoading = false;
      }
    }

    async _openSettings(model: ResolvedPlayerModel): Promise<void> {
      this._settingsOpen = true;
      if (this.hass && model.isMass && model.maEntityId) {
        this._maQueueInfo = await getMassQueueInfo(this.hass, model.maEntityId, true);
      } else {
        this._maQueueInfo = null;
      }
    }

    async _openDiscover(model: ResolvedPlayerModel): Promise<void> {
      this._discoverOpen = true;
      this._discoverError = "";
      if (!this.hass || !model.maEntityId) return;
      this._discoverLoading = true;
      try {
        if (this._discoverTab === "tracks") {
          const trackUri = await resolveCurrentTrackUri(
            this.hass,
            model.maEntityId,
            model.rawTitle,
            model.rawArtist,
            model.isMaTrackSynced
          );
          if (!trackUri) {
            this._similarTracks = [];
            return;
          }
          const tracks = await getSimilarTracks(this.hass, model.maEntityId, trackUri);
          this._similarTracks = filterOutSeedTrack(tracks, {
            trackUri,
            title: model.rawTitle,
            artist: model.rawArtist,
          });
        } else {
          const artistUri = await resolveArtistUri(this.hass, model.maEntityId, model.rawArtist);
          this._similarArtists = artistUri
            ? await getSimilarArtists(this.hass, model.maEntityId, artistUri)
            : [];
        }
      } catch (err) {
        this._discoverError = err instanceof Error ? err.message : "Could not load similar music";
      } finally {
        this._discoverLoading = false;
      }
    }

    _setActiveEntity(entityId: string, pin = false): void {
      this._activeEntityId = entityId;
      if (pin) this._focusPinned = true;
      this._lastActiveState = this.hass?.states?.[entityId]?.state || "";
      this.dispatchEvent(
        new CustomEvent("passable-media-room-changed", {
          bubbles: true,
          composed: true,
          detail: { entityId },
        })
      );
    }

    setActiveRoom(entityId: string): void {
      if (!this.config || !entityId) return;
      const rooms = getNormalizedRooms(this.config);
      if (!rooms.some((r) => r.entity_id === entityId)) return;
      this._setActiveEntity(entityId, true);
      this._mixerOpen = false;
    }

    _markInteraction(): void {
      this._lastInteractionTs = Date.now();
      this._focusPinned = true;
    }

    _showToast(msg: string): void {
      this._toastMessage = msg;
      this._toastVisible = true;
      if (this._toastTimer !== null) clearTimeout(this._toastTimer);
      this._toastTimer = window.setTimeout(() => {
        this._toastVisible = false;
      }, 2400);
    }

    _openMoreInfo(entityId: string, ev?: Event): void {
      ev?.stopPropagation();
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          bubbles: true,
          composed: true,
          detail: { entityId },
        })
      );
    }

    async _togglePlayPause(model: ResolvedPlayerModel, ev?: Event): Promise<void> {
      ev?.stopPropagation();
      this._markInteraction();
      if (!this.hass) return;
      const supportsPause = (model.supportedFeatures & MediaPlayerFeature.PAUSE) !== 0;
      const supportsStop = (model.supportedFeatures & MediaPlayerFeature.STOP) !== 0;
      const supportsPlay = (model.supportedFeatures & MediaPlayerFeature.PLAY) !== 0;
      if (model.isPlaying) {
        if (model.preferMaPlayback && model.maEntityId && model.maState?.state === "playing") {
          await this.hass.callService("media_player", "media_pause", { entity_id: model.maEntityId });
        } else if (supportsPause) {
          await this.hass.callService("media_player", "media_pause", { entity_id: model.entityId });
        } else {
          await this.hass.callService("media_player", supportsStop ? "media_stop" : "media_play_pause", {
            entity_id: model.entityId,
          });
        }
      } else if (model.preferMaPlayback && model.maEntityId) {
        const maUri = String(model.maState?.attributes?.media_content_id || "");
        const canReplayUri = Boolean(maUri && !/^https?:\/\//i.test(maUri));
        const hasActiveQueue = Boolean(model.maState?.attributes?.active_queue);
        if (model.maState?.state === "idle" && !hasActiveQueue && canReplayUri) {
          await playMassMedia(this.hass, model.maEntityId, maUri, undefined, "play");
          return;
        }
        try {
          await this.hass.callService("media_player", "media_play", { entity_id: model.maEntityId });
        } catch (err) {
          if (model.maState?.state === "idle" && canReplayUri) {
            await playMassMedia(this.hass, model.maEntityId, maUri, undefined, "play");
          } else {
            throw err;
          }
        }
      } else if (supportsPlay) {
        await this.hass.callService("media_player", "media_play", { entity_id: model.entityId });
      } else {
        await this.hass.callService("media_player", "media_play_pause", { entity_id: model.entityId });
      }
    }

    async _togglePower(model: ResolvedPlayerModel, ev?: Event): Promise<void> {
      ev?.stopPropagation();
      this._markInteraction();
      if (!this.hass || !model.supportsPower) return;
      if (model.isOn && (model.supportedFeatures & MediaPlayerFeature.TURN_OFF) !== 0) {
        await this.hass.callService("media_player", "turn_off", { entity_id: model.entityId });
      } else if (!model.isOn && (model.supportedFeatures & MediaPlayerFeature.TURN_ON) !== 0) {
        await this.hass.callService("media_player", "turn_on", { entity_id: model.entityId });
      } else {
        await this.hass.callService("media_player", "toggle", { entity_id: model.entityId });
      }
    }

    _getFavoriteKey(model: ResolvedPlayerModel): string {
      if (!model.maEntityId) return "";
      const idOrTitle = String(model.maState?.attributes?.media_content_id || model.rawTitle || "");
      return `${model.maEntityId}|${idOrTitle}`;
    }

    async _toggleFavorite(model: ResolvedPlayerModel, ev?: Event): Promise<void> {
      ev?.stopPropagation();
      this._markInteraction();
      if (!this.hass) return;
      const isFav = this._isCurrentTrackFavorited(model);
      const favKey = this._getFavoriteKey(model);
      const prevOverride = favKey ? this._favoriteOverrides[favKey] : undefined;
      const prevCurrentFav = this._currentTrackFavorited;
      const prevQueue = this._queueItems;
      const canUnfav = Boolean(
        isFav &&
          model.isMass &&
          model.maEntityId &&
          model.isMaTrackSynced &&
          hasMassQueueService(this.hass, "unfavorite_current_item")
      );
      if (!canUnfav && !model.favoriteButtonId) return;

      const nextFav = !canUnfav;
      if (favKey) {
        this._favoriteOverrides = { ...this._favoriteOverrides, [favKey]: nextFav };
      }
      this._currentTrackFavorited = nextFav;
      if (this._queueItems.some((q) => q.isPlaying)) {
        this._queueItems = this._queueItems.map((q) =>
          q.isPlaying ? { ...q, favorite: nextFav } : q
        );
      }

      try {
        if (canUnfav && model.maEntityId) {
          await unfavoriteCurrentMassItem(this.hass, model.maEntityId);
          this._showToast("Removed from favorites");
        } else if (model.favoriteButtonId) {
          await this.hass.callService("button", "press", { entity_id: model.favoriteButtonId });
          this._showToast("Added to favorites");
        }
        invalidateWsCache((k) => k.includes("get_queue_items"));
        if (this._favRefreshTimer !== null) clearTimeout(this._favRefreshTimer);
        if (model.maEntityId && hasMassQueueService(this.hass, "get_queue_items")) {
          const maEntityId = model.maEntityId;
          const title = model.rawTitle;
          const artist = model.rawArtist;
          this._favRefreshTimer = window.setTimeout(async () => {
            this._favRefreshTimer = null;
            if (!this.hass) return;
            try {
              const refreshed = await fetchMassQueueItems(this.hass, maEntityId, title, artist, true);
              const playing = refreshed.find((q) => q.isPlaying);
              if (this._getFavoriteKey(this._getActiveModel() || model) === favKey) {
                this._queueItems = refreshed;
                if (typeof playing?.favorite === "boolean") {
                  this._currentTrackFavorited = playing.favorite;
                  if (favKey && this._favoriteOverrides[favKey] === playing.favorite) {
                    const nextOv = { ...this._favoriteOverrides };
                    delete nextOv[favKey];
                    this._favoriteOverrides = nextOv;
                  }
                }
              }
            } catch {
              // Keep optimistic state if refresh fails
            }
          }, 1500);
        }
      } catch (err) {
        if (favKey) {
          const nextOv = { ...this._favoriteOverrides };
          if (prevOverride === undefined) delete nextOv[favKey];
          else nextOv[favKey] = prevOverride;
          this._favoriteOverrides = nextOv;
        }
        this._currentTrackFavorited = prevCurrentFav;
        this._queueItems = prevQueue;
        this._showToast(err instanceof Error ? err.message : "Favorite action failed");
      }
    }

    _isCurrentTrackFavorited(model: ResolvedPlayerModel): boolean {
      const key = this._getFavoriteKey(model);
      if (key && typeof this._favoriteOverrides[key] === "boolean") {
        return this._favoriteOverrides[key];
      }
      const playing = this._queueItems.find(
        (q) => q.isPlaying && (!model.rawTitle || q.title === model.rawTitle)
      );
      if (typeof playing?.favorite === "boolean") return playing.favorite;
      if (typeof this._currentTrackFavorited === "boolean") return this._currentTrackFavorited;
      return false;
    }

    async _togglePeerLink(model: ResolvedPlayerModel, peer: GroupablePeer, ev?: Event): Promise<void> {
      ev?.stopPropagation();
      this._markInteraction();
      if (!this.hass || peer.isSelf) return;
      this._busyPeers = { ...this._busyPeers, [peer.entityId]: true };
      try {
        await toggleSpeakerGroupMember(this.hass, model.groupCoordinatorId, peer.entityId, peer.isGrouped);
        this._showToast(peer.isGrouped ? `Unlinked ${peer.name}` : `Linked ${peer.name}`);
      } catch {
        this._showToast(`Failed to update ${peer.name}`);
      } finally {
        const next = { ...this._busyPeers };
        delete next[peer.entityId];
        this._busyPeers = next;
      }
    }

    async _toggleGroupAll(model: ResolvedPlayerModel, peers: GroupablePeer[]): Promise<void> {
      if (!this.hass) return;
      this._markInteraction();
      const nonSelf = peers.filter((p) => !p.isSelf).map((p) => p.entityId);
      if (nonSelf.length === 0) return;
      const allGrouped = peers.every((p) => p.isGrouped);
      try {
        if (allGrouped) {
          await unjoinAllPeers(this.hass, model.groupCoordinatorId, nonSelf);
          this._mixerOpen = false;
          this._showToast(`Unlinked all from ${model.name}`);
        } else {
          await joinAllSpeakers(this.hass, model.groupCoordinatorId, nonSelf);
          this._showToast(`Linked all ${peers.length} speakers`);
        }
      } catch {
        this._showToast("Could not update speaker group");
      }
    }

    _commitVolume(entityId: string, pct: number, syncGroup: boolean): void {
      if (!this.hass) return;
      this._markInteraction();
      setSpeakerVolume(this.hass, entityId, pct, syncGroup);
    }

    _stepVolume(entityId: string, curPct: number, delta: number, syncGroup: boolean): void {
      const next = Math.max(0, Math.min(100, curPct + delta));
      if (this.config?.options?.use_volume_up_down_for_step_buttons && this.hass) {
        void this.hass.callService("media_player", delta > 0 ? "volume_up" : "volume_down", {
          entity_id: entityId,
        });
      } else {
        this._commitVolume(entityId, next, syncGroup);
      }
    }

    _onSeekClick(model: ResolvedPlayerModel, ev: MouseEvent): void {
      if (!this.hass || model.duration <= 0) return;
      const el = ev.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      const target = Math.round(pct * model.duration);
      void this.hass.callService("media_player", "media_seek", {
        entity_id: model.queueEntityId,
        seek_position: target,
      });
    }

    async _handleClearQueue(model: ResolvedPlayerModel): Promise<void> {
      if (!this.hass || !model.maEntityId) return;
      if (!this._armedClear) {
        this._armedClear = true;
        if (this._clearArmTimer !== null) clearTimeout(this._clearArmTimer);
        this._clearArmTimer = window.setTimeout(() => {
          this._armedClear = false;
        }, 4000);
        return;
      }
      this._armedClear = false;
      if (this._clearArmTimer !== null) clearTimeout(this._clearArmTimer);
      try {
        await clearMassPlaylist(this.hass, model.maEntityId);
        this._showToast("Queue cleared");
        invalidateWsCache();
        void this._loadQueue(model, true);
      } catch {
        this._showToast("Failed to clear queue");
      }
    }

    async _startRadio(
      model: ResolvedPlayerModel,
      seedType: "track" | "artist" | "album"
    ): Promise<void> {
      if (!this.hass) return;
      const maUri = String(model.maState?.attributes?.media_content_id || "");
      const seed =
        seedType === "track"
          ? (model.isMaTrackSynced && maUri ? maUri : model.rawTitle)
          : seedType === "artist"
            ? model.rawArtist
            : model.rawAlbum;
      if (!seed) return;
      try {
        await startRadioMix(this.hass, model.entityId, model.maEntityId, seed, seedType);
        this._discoverOpen = false;
        this._showToast(`Started ${seedType} radio: ${seed}`);
      } catch (err) {
        this._showToast(err instanceof Error ? err.message : "Radio Mix failed");
      }
    }

    /* ---------------- Render Helpers ---------------- */

    _renderProgressBar(model: ResolvedPlayerModel): unknown {
      if (model.duration <= 0) return html``;
      const pos = getPlaybackPosition(model);
      const pct = Math.max(0, Math.min(100, (pos / model.duration) * 100));
      const waveId = `mp-w-${model.entityId.replace(/[^a-zA-Z0-9]/g, "")}`;

      return html`
        <div class="mp-progress-wrap">
          <div
            class="progress-hit-area"
            role="slider"
            aria-label="Seek Position"
            aria-valuemin="0"
            aria-valuemax="${Math.round(model.duration)}"
            aria-valuenow="${Math.round(pos)}"
            @click=${(ev: MouseEvent) => this._onSeekClick(model, ev)}
          >
            <div class="progress-root">
              <div class="inactive-track" style="width:calc(${100 - pct}% - 4px);"></div>
              ${model.isPlaying
                ? html`
                    <div class="active-wave-clip" style="width:${pct}%;">
                      <svg class="active-wave-svg" aria-hidden="true">
                        <defs>
                          <pattern id="${waveId}" width="28" height="12" patternUnits="userSpaceOnUse">
                            <path
                              d="M -14 6 Q -7 11, 0 6 T 14 6 T 28 6 T 42 6"
                              fill="none"
                              stroke="var(--mp-accent, var(--m3-primary))"
                              stroke-width="2.5"
                              stroke-linecap="round"
                            ></path>
                          </pattern>
                        </defs>
                        <rect class="active-wave-rect" x="0" y="0" width="100%" height="12" fill="url(#${waveId})"></rect>
                      </svg>
                    </div>
                  `
                : html`<div class="active-straight" style="width:${pct}%;"></div>`}
              <div class="progress-thumb" style="left:${pct}%;"></div>
              <div class="progress-stop-dot"></div>
            </div>
          </div>
          <div class="progress-times">
            <span>${formatTime(pos)}</span>
            <span>${formatTime(model.duration)}</span>
          </div>
        </div>
      `;
    }

    _renderVolumeRow(
      entityId: string,
      livePct: number | null,
      muted: boolean,
      syncGroup: boolean,
      extraTrailing: unknown = html``
    ): unknown {
      if (livePct === null) return html``;
      const key = `vol:${entityId}`;
      const val = this._dragValues[key] !== undefined ? this._dragValues[key] : livePct;
      const shown = muted ? 0 : val;
      const showSteps = Boolean(this.config?.options?.show_volume_step_buttons);

      return html`
        <div class="mp-vol-row">
          <button
            type="button"
            class="icon-circle-btn sm muted"
            aria-label="Mute or Unmute"
            @click=${() =>
              this.hass?.callService("media_player", "volume_mute", {
                entity_id: entityId,
                is_volume_muted: !muted,
              })}
          >
            <ha-ripple></ha-ripple>
            <ha-icon .icon=${muted || shown === 0 ? "mdi:volume-off" : "mdi:volume-high"}></ha-icon>
          </button>

          ${showSteps
            ? html`
                <button
                  type="button"
                  class="stepper-btn"
                  aria-label="Volume down"
                  @click=${() => this._stepVolume(entityId, val, -5, syncGroup)}
                >−</button>
              `
            : html``}

          <div class="slider-track vol-track">
            <div class="slider-fill" style="width:${shown}%;"></div>
            ${!showSteps ? html`<span class="vol-sign left">−</span><span class="vol-sign right">+</span>` : html``}
            <input
              type="range"
              min="0"
              max="100"
              .value=${String(shown)}
              class="dimmer-range"
              aria-label="Volume"
              @input=${(ev: Event) => {
                this._dragValues = { ...this._dragValues, [key]: Number((ev.target as HTMLInputElement).value) };
              }}
              @change=${(ev: Event) => {
                const nextVal = Number((ev.target as HTMLInputElement).value);
                const nextDrag = { ...this._dragValues };
                delete nextDrag[key];
                this._dragValues = nextDrag;
                this._commitVolume(entityId, nextVal, syncGroup);
              }}
            />
          </div>

          ${showSteps
            ? html`
                <button
                  type="button"
                  class="stepper-btn"
                  aria-label="Volume up"
                  @click=${() => this._stepVolume(entityId, val, 5, syncGroup)}
                >+</button>
              `
            : html``}

          <span class="slider-val">${shown}%</span>
          ${extraTrailing}
        </div>
      `;
    }

    _renderQuickLinkStrip(model: ResolvedPlayerModel, peers: GroupablePeer[]): unknown {
      if (!model.supportsGrouping || peers.length <= 1) return html``;
      const linkedCount = peers.filter((p) => p.isGrouped).length;
      const allLinked = linkedCount >= peers.length;

      return html`
        <div class="quick-link-box">
          <div class="quick-link-head">
            <span class="quick-link-title">
              <ha-icon icon="mdi:link-variant"></ha-icon>
              Quick-Link Speakers ${linkedCount > 1 ? html`<strong>(${linkedCount} linked)</strong>` : html``}
            </span>
            <button
              type="button"
              class="text-action-btn"
              @click=${() => void this._toggleGroupAll(model, peers)}
            >
              ${allLinked ? "Unlink All" : "Group All"}
            </button>
          </div>
          <div class="chip-strip">
            ${peers.map((peer) => {
              const busy = Boolean(this._busyPeers[peer.entityId]);
              return html`
                <button
                  type="button"
                  class="link-chip ${peer.isGrouped ? "selected" : ""} ${busy ? "busy" : ""}"
                  @click=${(ev: Event) => void this._togglePeerLink(model, peer, ev)}
                >
                  <ha-ripple></ha-ripple>
                  <ha-icon .icon=${peer.isGrouped ? "mdi:check" : "mdi:plus"}></ha-icon>
                  <span>${peer.shortName}${peer.isGrouped && !peer.isSelf ? ` · ${peer.volumePct}%` : ""}</span>
                </button>
              `;
            })}
          </div>
        </div>
      `;
    }

    _renderGroupMixer(model: ResolvedPlayerModel, peers: GroupablePeer[]): unknown {
      const linked = peers.filter((p) => p.isGrouped);
      if (!this._mixerOpen || linked.length < 2) return html``;

      return html`
        <div class="mixer-panel">
          <div class="mixer-head">
            <span>Linked Speaker Volumes</span>
            <button
              type="button"
              class="link-chip ${this._linkVolumes ? "selected" : ""}"
              @click=${() => {
                this._linkVolumes = !this._linkVolumes;
                this._showToast(`Link volumes ${this._linkVolumes ? "enabled" : "disabled"}`);
              }}
            >
              <ha-icon icon="mdi:link-variant"></ha-icon>
              <span>Link: ${this._linkVolumes ? "ON" : "OFF"}</span>
            </button>
          </div>
          ${linked.map((peer) => {
            const key = `vol:${peer.entityId}`;
            const cur = this._dragValues[key] !== undefined ? this._dragValues[key] : peer.volumePct;
            const shown = peer.muted ? 0 : cur;
            return html`
              <div class="slider-row">
                <span class="slider-label">${peer.shortName}</span>
                <div class="slider-track vol-track">
                  <div class="slider-fill" style="width:${shown}%;"></div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    .value=${String(shown)}
                    class="dimmer-range"
                    aria-label="${peer.name} volume"
                    @input=${(ev: Event) => {
                      this._dragValues = { ...this._dragValues, [key]: Number((ev.target as HTMLInputElement).value) };
                    }}
                    @change=${(ev: Event) => {
                      const nextVal = Number((ev.target as HTMLInputElement).value);
                      const nextDrag = { ...this._dragValues };
                      delete nextDrag[key];
                      this._dragValues = nextDrag;
                      this._commitVolume(peer.entityId, nextVal, false);
                    }}
                  />
                </div>
                <span class="slider-val">${shown}%</span>
                ${!peer.isSelf
                  ? html`
                      <button
                        type="button"
                        class="icon-circle-btn sm muted"
                        aria-label="Unlink ${peer.name}"
                        @click=${(ev: Event) => void this._togglePeerLink(model, peer, ev)}
                      >
                        <ha-icon icon="mdi:close"></ha-icon>
                      </button>
                    `
                  : html``}
              </div>
            `;
          })}
        </div>
      `;
    }

    _renderNowPlayingPane(
      model: ResolvedPlayerModel,
      peers: GroupablePeer[],
      allRooms: NormalizedRoomConfig[],
      showRoomSwitcherTrigger: boolean
    ): unknown {
      const linkedCount = peers.filter((p) => p.isGrouped).length;
      const extraCount = linkedCount > 1 ? linkedCount - 1 : 0;
      const isFav = this._isCurrentTrackFavorited(model);
      const canFav = Boolean(model.favoriteButtonId && model.isMaTrackSynced && model.rawTitle);
      const canDiscover = Boolean(model.isMass && model.maEntityId);
      const repeatIcon =
        model.repeat === "one" ? "mdi:repeat-once" : model.repeat === "all" ? "mdi:repeat" : "mdi:repeat-off";

      const mixBtn =
        extraCount > 0
          ? html`
              <button
                type="button"
                class="link-chip ${this._mixerOpen ? "selected" : ""}"
                @click=${() => {
                  this._mixerOpen = !this._mixerOpen;
                }}
              >
                <ha-icon icon="mdi:tune-vertical"></ha-icon>
                <span>Mix (${linkedCount})</span>
              </button>
            `
          : html``;

      return html`
        <div class="now-pane">
          ${!this.config?.options?.hide_selected_player_header
            ? html`
                <div class="mp-top-bar">
                  ${showRoomSwitcherTrigger && allRooms.length > 1
                    ? html`
                        <button
                          type="button"
                          class="room-focus-pill"
                          @click=${() => {
                            this._roomSwitcherOpen = true;
                          }}
                        >
                          <ha-ripple></ha-ripple>
                          <ha-icon .icon=${model.icon}></ha-icon>
                          <span class="label">
                            ${model.name}${extraCount > 0 ? html` <span class="count-accent">+${extraCount}</span>` : html``}
                          </span>
                          <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
                        </button>
                      `
                    : html`
                        <div class="room-focus-pill" @click=${() => this._openMoreInfo(model.entityId)}>
                          <ha-icon .icon=${model.icon}></ha-icon>
                          <span class="label">
                            ${model.name}${extraCount > 0 ? html` <span class="count-accent">+${extraCount}</span>` : html``}
                          </span>
                        </div>
                      `}
                  <div class="top-actions">
                    ${canDiscover
                      ? html`
                          <button
                            type="button"
                            class="icon-circle-btn muted"
                            title="Transfer Queue"
                            aria-label="Transfer Queue"
                            @click=${() => {
                              this._transferOpen = true;
                            }}
                          >
                            <ha-ripple></ha-ripple>
                            <ha-icon icon="mdi:transfer"></ha-icon>
                          </button>
                        `
                      : html``}
                    <button
                      type="button"
                      class="icon-circle-btn muted"
                      title="Speaker & Queue Settings"
                      aria-label="Speaker and Queue Settings"
                      @click=${() => void this._openSettings(model)}
                    >
                      <ha-ripple></ha-ripple>
                      <ha-icon icon="mdi:tune"></ha-icon>
                    </button>
                    ${model.supportsPower
                      ? html`
                          <button
                            type="button"
                            class="icon-circle-btn muted"
                            title="Power"
                            aria-label="Power"
                            @click=${(ev: Event) => void this._togglePower(model, ev)}
                          >
                            <ha-ripple></ha-ripple>
                            <ha-icon icon="mdi:power"></ha-icon>
                          </button>
                        `
                      : html``}
                  </div>
                </div>
              `
            : html``}

          <div class="art-stage">
            <div class="mp-art-frame" @click=${() => this._openMoreInfo(model.entityId)}>
              ${model.artworkUrl
                ? html`<img class="mp-art-img" src="${model.artworkUrl}" alt="${model.title}" />`
                : html`<div class="mp-art-placeholder"><ha-icon .icon=${model.icon}></ha-icon></div>`}
            </div>
          </div>

          <div class="mp-meta-row">
            ${canFav
              ? html`
                  <button
                    type="button"
                    class="icon-circle-btn ${isFav ? "heart-on" : "muted"}"
                    title="${isFav ? "Remove from favorites" : "Add to favorites"}"
                    aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}"
                    aria-pressed=${isFav ? "true" : "false"}
                    @click=${(ev: Event) => void this._toggleFavorite(model, ev)}
                  >
                    <ha-ripple></ha-ripple>
                    <ha-icon .icon=${isFav ? "mdi:heart" : "mdi:heart-outline"}></ha-icon>
                  </button>
                `
              : html`<div style="width:36px"></div>`}
            <div class="mp-meta-center">
              <div class="mp-title">${model.title}</div>
              <div class="mp-subtitle">${model.subtitle}</div>
            </div>
            ${canDiscover && model.rawTitle
              ? html`
                  <button
                    type="button"
                    class="icon-circle-btn muted"
                    title="Radio & Similar Music"
                    aria-label="Radio and Similar Music"
                    @click=${() => void this._openDiscover(model)}
                  >
                    <ha-ripple></ha-ripple>
                    <ha-icon icon="mdi:creation"></ha-icon>
                  </button>
                `
              : html`<div style="width:36px"></div>`}
          </div>

          ${this._renderProgressBar(model)}

          <div class="mp-transport-row">
            <button
              type="button"
              class="icon-circle-btn ${model.shuffle ? "accent" : "muted"}"
              aria-label="Shuffle"
              @click=${() =>
                this.hass?.callService("media_player", "shuffle_set", {
                  entity_id: model.queueEntityId,
                  shuffle: !model.shuffle,
                })}
            >
              <ha-ripple></ha-ripple>
              <ha-icon .icon=${model.shuffle ? "mdi:shuffle-variant" : "mdi:shuffle-disabled"}></ha-icon>
            </button>

            <button
              type="button"
              class="icon-circle-btn lg"
              aria-label="Previous"
              @click=${() =>
                this.hass?.callService("media_player", "media_previous_track", {
                  entity_id: model.queueEntityId,
                })}
            >
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:skip-previous"></ha-icon>
            </button>

            <button
              type="button"
              class="play-hero-btn ${model.isPlaying ? "playing" : ""}"
              aria-label="Play or Pause"
              @click=${(ev: Event) => void this._togglePlayPause(model, ev)}
            >
              <ha-ripple></ha-ripple>
              <ha-icon .icon=${model.isPlaying ? "mdi:pause" : "mdi:play"}></ha-icon>
            </button>

            <button
              type="button"
              class="icon-circle-btn lg"
              aria-label="Next"
              @click=${() =>
                this.hass?.callService("media_player", "media_next_track", {
                  entity_id: model.queueEntityId,
                })}
            >
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:skip-next"></ha-icon>
            </button>

            <button
              type="button"
              class="icon-circle-btn ${model.repeat !== "off" ? "accent" : "muted"}"
              aria-label="Repeat"
              @click=${() => {
                const next = model.repeat === "off" ? "one" : model.repeat === "one" ? "all" : "off";
                void this.hass?.callService("media_player", "repeat_set", {
                  entity_id: model.queueEntityId,
                  repeat: next,
                });
              }}
            >
              <ha-ripple></ha-ripple>
              <ha-icon .icon=${repeatIcon}></ha-icon>
            </button>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            ${this._renderVolumeRow(
              model.groupCoordinatorId,
              model.volumePct,
              model.muted,
              this._linkVolumes,
              mixBtn
            )}
            ${this._renderGroupMixer(model, peers)}
            ${this._renderQuickLinkStrip(model, peers)}
          </div>
        </div>
      `;
    }

    _renderQueuePane(model: ResolvedPlayerModel): unknown {
      const canClearUpcoming = Boolean(this.hass && hasMassQueueService(this.hass, "clear_queue_from_here"));
      const canMoveNext = Boolean(this.hass && hasMassQueueService(this.hass, "move_queue_item_next"));

      return html`
        <div class="pane-root">
          <div class="pane-header">
            <div>
              <div class="pane-title">Up Next</div>
              <div class="pane-sub">${this._queueItems.length} tracks</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              <button
                type="button"
                class="icon-circle-btn sm muted"
                aria-label="Refresh Queue"
                @click=${() => void this._loadQueue(model, true)}
              >
                <ha-icon icon="mdi:refresh"></ha-icon>
              </button>
              ${canClearUpcoming && this._queueItems.length > 1
                ? html`
                    <button
                      type="button"
                      class="action-pill"
                      @click=${async () => {
                        if (!this.hass || !model.maEntityId) return;
                        await clearMassQueueFromHere(this.hass, model.maEntityId);
                        this._showToast("Cleared upcoming queue");
                        void this._loadQueue(model, true);
                      }}
                    >
                      Clear Up Next
                    </button>
                  `
                : html``}
              ${this._queueItems.length > 0
                ? html`
                    <button
                      type="button"
                      class="action-pill ${this._armedClear ? "danger" : ""}"
                      @click=${() => void this._handleClearQueue(model)}
                    >
                      ${this._armedClear ? "Tap Again" : "Clear"}
                    </button>
                  `
                : html``}
            </div>
          </div>

          <div class="pane-scroll thin-scroll">
            ${this._queueLoading
              ? html`<div class="empty-state">Loading queue...</div>`
              : this._queueError
                ? html`<div class="empty-state">${this._queueError}</div>`
                : this._queueItems.length === 0
                  ? html`<div class="empty-state">Queue is empty. Search or browse to add music.</div>`
                  : this._queueItems.map(
                      (q) => html`
                        <div class="media-list-row ${q.isPlaying ? "active" : ""}">
                          <button
                            type="button"
                            class="media-row-main"
                            @click=${async () => {
                              if (!this.hass || !model.maEntityId) return;
                              await playMassQueueItem(this.hass, model.maEntityId, q.id);
                              this._showToast(`Playing ${q.title}`);
                            }}
                          >
                            <div class="row-thumb">
                              ${q.artworkUrl
                                ? html`<img src="${q.artworkUrl}" alt="" loading="lazy" />`
                                : html`<ha-icon icon="mdi:music-note"></ha-icon>`}
                            </div>
                            <div class="row-meta">
                              <div class="row-title">${q.title}</div>
                              <div class="row-sub">
                                ${[q.artist, q.duration ? formatTime(q.duration) : ""].filter(Boolean).join(" · ")}
                              </div>
                            </div>
                          </button>
                          ${q.isPlaying
                            ? html`<span class="mini-pill">Now</span>`
                            : html`
                                <div style="display:flex;gap:2px;">
                                  ${canMoveNext
                                    ? html`
                                        <button
                                          type="button"
                                          class="icon-circle-btn sm muted"
                                          title="Play Next"
                                          aria-label="Play Next"
                                          @click=${async () => {
                                            if (!this.hass || !model.maEntityId) return;
                                            await moveMassQueueItemNext(this.hass, model.maEntityId, q.id);
                                            this._showToast(`Moved ${q.title} to Play Next`);
                                            void this._loadQueue(model, true);
                                          }}
                                        >
                                          <ha-icon icon="mdi:playlist-play"></ha-icon>
                                        </button>
                                      `
                                    : html``}
                                  <button
                                    type="button"
                                    class="icon-circle-btn sm muted"
                                    title="Remove"
                                    aria-label="Remove from Queue"
                                    @click=${async () => {
                                      if (!this.hass || !model.maEntityId) return;
                                      await removeMassQueueItem(this.hass, model.maEntityId, q.id);
                                      void this._loadQueue(model, true);
                                    }}
                                  >
                                    <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                                  </button>
                                </div>
                              `}
                        </div>
                      `
                    )}
          </div>
        </div>
      `;
    }

    _renderSearchPane(model: ResolvedPlayerModel): unknown {
      const filters: Array<{ id: MaFilterType; label: string }> = [
        { id: "all", label: "All" },
        { id: "track", label: "Tracks" },
        { id: "playlist", label: "Playlists" },
        { id: "album", label: "Albums" },
        { id: "artist", label: "Artists" },
        { id: "radio", label: "Radio" },
      ];
      const hasRecs = Boolean(this.hass && hasMassQueueService(this.hass, "get_recommendations"));

      return html`
        <div class="pane-root">
          <div class="search-controls">
            <div class="search-row">
              <div class="search-box">
                <ha-icon icon="mdi:magnify"></ha-icon>
                <input
                  type="text"
                  class="search-input"
                  placeholder="Search Music Assistant..."
                  .value=${this._searchQuery}
                  @input=${(ev: Event) => {
                    const val = (ev.target as HTMLInputElement).value;
                    if (this._searchTimer !== null) clearTimeout(this._searchTimer);
                    this._searchTimer = window.setTimeout(() => {
                      this._searchQuery = val;
                    }, 450);
                  }}
                />
                ${this._searchQuery
                  ? html`
                      <button
                        type="button"
                        class="icon-circle-btn sm muted"
                        aria-label="Clear search"
                        @click=${() => {
                          this._searchQuery = "";
                        }}
                      >
                        <ha-icon icon="mdi:close"></ha-icon>
                      </button>
                    `
                  : html``}
              </div>
              <select
                class="m3-select"
                aria-label="Enqueue mode"
                .value=${this._enqueueMode}
                @change=${(ev: Event) => {
                  this._enqueueMode = (ev.target as HTMLSelectElement).value as MaEnqueueMode;
                }}
              >
                <option value="play">Play Now</option>
                <option value="next">Play Next</option>
                <option value="add">Add Queue</option>
                <option value="replace">Replace</option>
              </select>
            </div>

            ${!this._searchQuery.trim() && hasRecs
              ? html`
                  <div class="popup-tabs cols-2">
                    <button
                      type="button"
                      class="popup-tab inline ${this._searchSource === "favorites" ? "active-tab" : ""}"
                      @click=${() => {
                        this._searchSource = "favorites";
                      }}
                    >
                      <ha-icon icon="mdi:heart"></ha-icon>
                      <span>Favorites</span>
                    </button>
                    <button
                      type="button"
                      class="popup-tab inline ${this._searchSource === "for-you" ? "active-tab" : ""}"
                      @click=${() => {
                        this._searchSource = "for-you";
                      }}
                    >
                      <ha-icon icon="mdi:auto-fix"></ha-icon>
                      <span>For You</span>
                    </button>
                  </div>
                `
              : html``}

            ${this._searchQuery.trim() || this._searchSource === "favorites"
              ? html`
                  <div class="chip-strip">
                    ${filters.map(
                      (f) => html`
                        <button
                          type="button"
                          class="link-chip ${this._searchFilter === f.id ? "selected" : ""}"
                          @click=${() => {
                            this._searchFilter = f.id;
                          }}
                        >
                          ${f.label}
                        </button>
                      `
                    )}
                  </div>
                `
              : html``}
          </div>

          <div class="pane-scroll thin-scroll">
            ${this._searchLoading
              ? html`<div class="empty-state">Loading Music Assistant library...</div>`
              : !this._searchQuery.trim() && this._searchSource === "for-you"
                ? this._recFolders.length === 0
                  ? html`<div class="empty-state">No recommendations available.</div>`
                  : this._recFolders.map(
                      (folder) => html`
                        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
                          <div class="section-label">${folder.name}</div>
                          <div class="browse-grid">
                            ${folder.items.slice(0, 8).map(
                              (it) => html`
                                <button
                                  type="button"
                                  class="browse-card"
                                  @click=${async () => {
                                    if (!this.hass || !model.maEntityId) return;
                                    await playMassMedia(
                                      this.hass,
                                      model.maEntityId,
                                      it.uri,
                                      it.media_type,
                                      this._enqueueMode
                                    );
                                    this._showToast(`Queued ${it.name}`);
                                  }}
                                >
                                  <div class="browse-art">
                                    ${it.image
                                      ? html`<img src="${it.image}" alt="" loading="lazy" />`
                                      : html`<ha-icon icon="mdi:music"></ha-icon>`}
                                  </div>
                                  <div class="browse-text">
                                    <div class="row-title">${it.name}</div>
                                    <div class="row-sub">${it.media_type}</div>
                                  </div>
                                </button>
                              `
                            )}
                          </div>
                        </div>
                      `
                    )
                : this._searchResults.length === 0
                  ? html`<div class="empty-state">No results found.</div>`
                  : this._searchResults.map(
                      (item) => html`
                        <div class="media-list-row">
                          <button
                            type="button"
                            class="media-row-main"
                            @click=${async () => {
                              if (!this.hass || !model.maEntityId) return;
                              await playMassMedia(
                                this.hass,
                                model.maEntityId,
                                item.uri,
                                item.media_type,
                                this._enqueueMode
                              );
                              this._showToast(
                                `${this._enqueueMode === "add" ? "Added" : "Playing"} ${item.name}`
                              );
                            }}
                          >
                            <div class="row-thumb ${item.media_type === "artist" ? "round" : ""}">
                              ${item.image
                                ? html`<img src="${item.image}" alt="" loading="lazy" />`
                                : html`<ha-icon icon="mdi:music"></ha-icon>`}
                            </div>
                            <div class="row-meta">
                              <div class="row-title">${item.name}</div>
                              <div class="row-sub">
                                ${[item.artist, item.media_type].filter(Boolean).join(" · ")}
                              </div>
                            </div>
                          </button>
                          <span class="mini-pill neutral">${item.media_type}</span>
                        </div>
                      `
                    )}
          </div>
        </div>
      `;
    }

    _renderBrowsePane(model: ResolvedPlayerModel): unknown {
      if (!model.browserEntityId) {
        return html`<div class="empty-state">Media browser is unavailable for this player.</div>`;
      }
      return html`
        <div class="pane-root">
          <div class="pane-header" style="justify-content:flex-start;overflow-x:auto;">
            <button
              type="button"
              class="text-action-btn"
              @click=${() => {
                this._browseHistory = [];
              }}
            >
              Library
            </button>
            ${this._browseHistory.map(
              (crumb, idx) => html`
                <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:16px;color:var(--mp-on-muted, var(--m3-on-surface-variant));"></ha-icon>
                <button
                  type="button"
                  class="text-action-btn"
                  @click=${() => {
                    this._browseHistory = this._browseHistory.slice(0, idx + 1);
                  }}
                >
                  ${crumb.title}
                </button>
              `
            )}
          </div>
          <div class="pane-scroll thin-scroll">
            ${this._browseLoading
              ? html`<div class="empty-state">Browsing media...</div>`
              : this._browseItems.length === 0
                ? html`<div class="empty-state">No media items found.</div>`
                : html`
                    <div class="browse-grid">
                      ${this._browseItems.map(
                        (item) => html`
                          <button
                            type="button"
                            class="browse-card"
                            @click=${async () => {
                              if (item.can_expand) {
                                this._browseHistory = [...this._browseHistory, item];
                              } else if (item.can_play && this.hass && model.browserEntityId) {
                                await this.hass.callService("media_player", "play_media", {
                                  entity_id: model.browserEntityId,
                                  media_content_id: item.media_content_id,
                                  media_content_type: item.media_content_type,
                                });
                                this._showToast(`Playing ${item.title}`);
                              }
                            }}
                          >
                            <div class="browse-art">
                              ${item.thumbnail
                                ? html`<img src="${item.thumbnail}" alt="" loading="lazy" />`
                                : html`<ha-icon .icon=${item.can_expand ? "mdi:folder-music" : "mdi:music-note"}></ha-icon>`}
                            </div>
                            <div class="browse-text">
                              <div class="row-title">${item.title}</div>
                              <div class="row-sub">${item.can_expand ? "Folder" : item.media_class}</div>
                            </div>
                          </button>
                        `
                      )}
                    </div>
                  `}
          </div>
        </div>
      `;
    }

    _renderRoomsPane(
      activeModel: ResolvedPlayerModel,
      peers: GroupablePeer[],
      allRooms: NormalizedRoomConfig[]
    ): unknown {
      return html`
        <div class="pane-root">
          <div class="pane-header">
            <div>
              <div class="pane-title">All Rooms</div>
              <div class="pane-sub">Tap a room to focus · Tap Link on Sonos speakers</div>
            </div>
          </div>
          <div class="pane-scroll thin-scroll">
            ${allRooms.map((entry) => {
              const m = resolvePlayerModel(this.hass, entry);
              const focused = m.entityId === activeModel.entityId;
              const peerMatch = peers.find((p) => p.entityId === m.groupCoordinatorId);
              return html`
                <div class="surface-row ${focused ? "active" : ""}">
                  <button
                    type="button"
                    class="media-row-main"
                    @click=${() => {
                      this._markInteraction();
                      this._setActiveEntity(m.entityId, true);
                      this._mixerOpen = false;
                      this._showToast(`Focused on ${m.name}`);
                    }}
                  >
                    <div class="row-thumb">
                      ${m.artworkUrl
                        ? html`<img src="${m.artworkUrl}" alt="" loading="lazy" />`
                        : html`<ha-icon .icon=${m.icon}></ha-icon>`}
                    </div>
                    <div class="row-meta">
                      <div class="row-title">${m.name}</div>
                      <div class="row-sub">
                        ${m.isPlaying ? m.title : m.state.charAt(0).toUpperCase() + m.state.slice(1)}
                      </div>
                    </div>
                  </button>
                  ${peerMatch && !peerMatch.isSelf
                    ? html`
                        <button
                          type="button"
                          class="link-chip ${peerMatch.isGrouped ? "selected" : ""}"
                          @click=${(ev: Event) => void this._togglePeerLink(activeModel, peerMatch, ev)}
                        >
                          <ha-icon .icon=${peerMatch.isGrouped ? "mdi:check" : "mdi:plus"}></ha-icon>
                          <span>${peerMatch.isGrouped ? "Linked" : "Link"}</span>
                        </button>
                      `
                    : focused
                      ? html`<span class="mini-pill">Active</span>`
                      : html``}
                </div>
              `;
            })}
          </div>
        </div>
      `;
    }

    _renderCompactTv(model: ResolvedPlayerModel): unknown {
      return html`
        <div class="compact-wrap ${model.isOn ? "" : "off"}">
          <div class="compact-top">
            <div class="icon-well"><ha-icon icon="mdi:television"></ha-icon></div>
            <div class="row-meta">
              <div class="row-title">${model.name}</div>
              <div class="row-sub">
                ${model.isOn
                  ? [model.source || "On", model.rawTitle].filter(Boolean).join(" · ")
                  : "Off · Standby"}
              </div>
            </div>
            <button
              type="button"
              class="icon-circle-btn ${model.isOn ? "active" : "filled"}"
              aria-label="Toggle TV Power"
              @click=${(ev: Event) => void this._togglePower(model, ev)}
            >
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:power"></ha-icon>
            </button>
          </div>
          ${model.isOn && model.sourceList.length > 0
            ? html`
                <div class="chip-strip">
                  ${model.sourceList.map(
                    (src) => html`
                      <button
                        type="button"
                        class="link-chip ${model.source === src ? "selected" : ""}"
                        @click=${() =>
                          this.hass?.callService("media_player", "select_source", {
                            entity_id: model.entityId,
                            source: src,
                          })}
                      >
                        ${src}
                      </button>
                    `
                  )}
                </div>
              `
            : html``}
          ${model.isOn ? this._renderVolumeRow(model.entityId, model.volumePct, model.muted, false) : html``}
        </div>
      `;
    }

    _renderCompactCard(model: ResolvedPlayerModel, peers: GroupablePeer[]): unknown {
      if (this.config?.options?.hide_when_off && !model.isOn) return html``;
      if (this.config?.options?.hide_when_group_child && model.isGroupChild) return html``;
      if (model.isTv) return this._renderCompactTv(model);

      const linkedCount = peers.filter((p) => p.isGrouped).length;
      const extraCount = linkedCount > 1 ? linkedCount - 1 : 0;
      const showPower =
        model.supportsPower &&
        (!model.isOn || Boolean(this.config?.options?.always_show_power_button));

      return html`
        <div class="compact-wrap ${model.isOn ? "" : "off"}">
          <div class="compact-top">
            <button
              type="button"
              class="compact-art"
              aria-label="Open player details"
              @click=${() => {
                if (this.config?.tap_opens_popup) {
                  this._popupOpen = true;
                } else {
                  this._openMoreInfo(model.entityId);
                }
              }}
            >
              ${model.artworkUrl
                ? html`<img src="${model.artworkUrl}" alt="${model.title}" />`
                : html`<ha-icon .icon=${model.icon}></ha-icon>`}
            </button>

            <div class="compact-info">
              <div class="compact-header-row">
                <div class="row-meta">
                  <div class="row-title">${model.title}</div>
                  <div class="row-sub">
                    ${model.name}${extraCount > 0 ? ` +${extraCount}` : ""}${model.subtitle && model.subtitle !== model.name ? ` · ${model.subtitle}` : ""}
                  </div>
                </div>
                <div style="display:flex;gap:2px;flex-shrink:0;">
                  <button
                    type="button"
                    class="icon-circle-btn sm muted"
                    aria-label="Settings"
                    @click=${() => void this._openSettings(model)}
                  >
                    <ha-icon icon="mdi:tune"></ha-icon>
                  </button>
                  ${showPower
                    ? html`
                        <button
                          type="button"
                          class="icon-circle-btn sm muted"
                          aria-label="Power"
                          @click=${(ev: Event) => void this._togglePower(model, ev)}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      `
                    : html``}
                </div>
              </div>

              <div class="compact-controls-row">
                <div class="compact-transport">
                  <button
                    type="button"
                    class="icon-circle-btn sm"
                    aria-label="Previous"
                    @click=${() =>
                      this.hass?.callService("media_player", "media_previous_track", {
                        entity_id: model.queueEntityId,
                      })}
                  >
                    <ha-icon icon="mdi:skip-previous"></ha-icon>
                  </button>
                  <button
                    type="button"
                    class="compact-play-btn ${model.isPlaying ? "playing" : ""}"
                    aria-label="Play or Pause"
                    @click=${(ev: Event) => void this._togglePlayPause(model, ev)}
                  >
                    <ha-icon .icon=${model.isPlaying ? "mdi:pause" : "mdi:play"}></ha-icon>
                  </button>
                  <button
                    type="button"
                    class="icon-circle-btn sm"
                    aria-label="Next"
                    @click=${() =>
                      this.hass?.callService("media_player", "media_next_track", {
                        entity_id: model.queueEntityId,
                      })}
                  >
                    <ha-icon icon="mdi:skip-next"></ha-icon>
                  </button>
                </div>

                <div style="display:flex;align-items:center;gap:4px;">
                  ${peers.length > 1
                    ? html`
                        <button
                          type="button"
                          class="link-chip ${this._compactDrawer === "link" || extraCount > 0 ? "selected" : ""}"
                          @click=${() => {
                            this._compactDrawer = this._compactDrawer === "link" ? "" : "link";
                          }}
                        >
                          <ha-icon icon="mdi:link-variant"></ha-icon>
                          <span>Link${extraCount > 0 ? ` (+${extraCount})` : ""}</span>
                        </button>
                      `
                    : html``}
                  ${model.isMass
                    ? html`
                        <button
                          type="button"
                          class="icon-circle-btn sm ${this._compactDrawer === "queue" ? "active" : "muted"}"
                          aria-label="Queue"
                          @click=${() => {
                            this._compactDrawer = this._compactDrawer === "queue" ? "" : "queue";
                          }}
                        >
                          <ha-icon icon="mdi:playlist-music"></ha-icon>
                        </button>
                      `
                    : html``}
                  ${model.browserEntityId
                    ? html`
                        <button
                          type="button"
                          class="icon-circle-btn sm ${this._compactDrawer === "browse" ? "active" : "muted"}"
                          aria-label="Browse Media"
                          @click=${() => {
                            this._compactDrawer = this._compactDrawer === "browse" ? "" : "browse";
                          }}
                        >
                          <ha-icon icon="mdi:folder-music"></ha-icon>
                        </button>
                      `
                    : html``}
                </div>
              </div>
            </div>
          </div>

          ${model.isOn
            ? this._renderVolumeRow(model.groupCoordinatorId, model.volumePct, model.muted, this._linkVolumes)
            : html``}

          ${this._compactDrawer === "link" && peers.length > 1
            ? html`
                <div class="compact-drawer thin-scroll">
                  ${this._renderQuickLinkStrip(model, peers)}
                  ${extraCount > 0
                    ? html`
                        <div style="display:flex;flex-direction:column;gap:8px;padding-top:4px;">
                          ${peers
                            .filter((p) => p.isGrouped)
                            .map((peer) => {
                              const key = `vol:${peer.entityId}`;
                              const cur = this._dragValues[key] !== undefined ? this._dragValues[key] : peer.volumePct;
                              return html`
                                <div class="slider-row">
                                  <span class="slider-label">${peer.shortName}</span>
                                  <div class="slider-track vol-track">
                                    <div class="slider-fill" style="width:${peer.muted ? 0 : cur}%;"></div>
                                    <input
                                      type="range"
                                      min="0"
                                      max="100"
                                      .value=${String(peer.muted ? 0 : cur)}
                                      class="dimmer-range"
                                      @input=${(ev: Event) => {
                                        this._dragValues = {
                                          ...this._dragValues,
                                          [key]: Number((ev.target as HTMLInputElement).value),
                                        };
                                      }}
                                      @change=${(ev: Event) => {
                                        const nv = Number((ev.target as HTMLInputElement).value);
                                        const nd = { ...this._dragValues };
                                        delete nd[key];
                                        this._dragValues = nd;
                                        this._commitVolume(peer.entityId, nv, false);
                                      }}
                                    />
                                  </div>
                                  <span class="slider-val">${peer.muted ? 0 : cur}%</span>
                                </div>
                              `;
                            })}
                        </div>
                      `
                    : html``}
                </div>
              `
            : this._compactDrawer === "queue"
              ? html`<div class="compact-drawer thin-scroll">${this._renderQueuePane(model)}</div>`
              : this._compactDrawer === "search"
                ? html`<div class="compact-drawer thin-scroll">${this._renderSearchPane(model)}</div>`
                : this._compactDrawer === "browse"
                  ? html`<div class="compact-drawer thin-scroll">${this._renderBrowsePane(model)}</div>`
                  : html``}
        </div>
      `;
    }

    _renderMiniCard(model: ResolvedPlayerModel, peers: GroupablePeer[]): unknown {
      const extraCount = Math.max(0, peers.filter((p) => p.isGrouped).length - 1);
      return html`
        <div class="mini-strip">
          <button
            type="button"
            class="row-thumb"
            style="border:none;padding:0;cursor:pointer;"
            @click=${() => {
              this._popupOpen = true;
            }}
          >
            ${model.artworkUrl
              ? html`<img src="${model.artworkUrl}" alt="" />`
              : html`<ha-icon .icon=${model.icon}></ha-icon>`}
          </button>
          <div class="row-meta" style="cursor:pointer;" @click=${() => { this._popupOpen = true; }}>
            <div class="row-title">${model.title}</div>
            <div class="row-sub">${model.name}${extraCount > 0 ? ` +${extraCount}` : ""}</div>
          </div>
          <button
            type="button"
            class="compact-play-btn ${model.isPlaying ? "playing" : ""}"
            aria-label="Play or Pause"
            @click=${(ev: Event) => void this._togglePlayPause(model, ev)}
          >
            <ha-icon .icon=${model.isPlaying ? "mdi:pause" : "mdi:play"}></ha-icon>
          </button>
          <button
            type="button"
            class="icon-circle-btn sm muted"
            aria-label="Next"
            @click=${() =>
              this.hass?.callService("media_player", "media_next_track", {
                entity_id: model.queueEntityId,
              })}
          >
            <ha-icon icon="mdi:skip-next"></ha-icon>
          </button>
        </div>
      `;
    }

    _renderHubCard(
      model: ResolvedPlayerModel,
      peers: GroupablePeer[],
      allRooms: NormalizedRoomConfig[]
    ): unknown {
      const desktop = this._isDesktop;
      const tabs: Array<{ id: HubTab; icon: string; label: string }> = desktop
        ? [
            { id: "queue", icon: "mdi:playlist-music", label: "Queue" },
            { id: "search", icon: "mdi:magnify", label: "Search" },
            { id: "browse", icon: "mdi:folder-music", label: "Browse" },
            { id: "rooms", icon: "mdi:speaker-multiple", label: "Rooms" },
          ]
        : [
            { id: "now", icon: "mdi:home", label: "Now" },
            { id: "search", icon: "mdi:magnify", label: "Search" },
            { id: "browse", icon: "mdi:folder-music", label: "Browse" },
            { id: "queue", icon: "mdi:playlist-music", label: "Queue" },
          ];

      const currentTab = desktop ? this._hubTab : this._mobileTab;

      const renderActivePane = (tab: HubTab) => {
        if (tab === "queue") return this._renderQueuePane(model);
        if (tab === "search") return this._renderSearchPane(model);
        if (tab === "browse") return this._renderBrowsePane(model);
        if (tab === "rooms") return this._renderRoomsPane(model, peers, allRooms);
        return this._renderNowPlayingPane(model, peers, allRooms, true);
      };

      return html`
        <div class="hub-shell ${desktop ? "desktop" : ""}">
          ${desktop
            ? html`
                <div class="hub-now-col thin-scroll">
                  ${this._renderNowPlayingPane(model, peers, allRooms, true)}
                </div>
                <div class="hub-right-col">${renderActivePane(this._hubTab)}</div>
              `
            : this._mobileTab === "now"
              ? html`
                  <div class="hub-now-col thin-scroll">
                    ${this._renderNowPlayingPane(model, peers, allRooms, true)}
                  </div>
                `
              : html`<div class="hub-right-col">${renderActivePane(this._mobileTab)}</div>`}

          <div class="hub-footer">
            ${!desktop && this._mobileTab !== "now"
              ? html`
                  <div class="mini-bar">
                    <button
                      type="button"
                      class="media-row-main"
                      @click=${() => {
                        this._mobileTab = "now";
                      }}
                    >
                      <div class="row-thumb">
                        ${model.artworkUrl
                          ? html`<img src="${model.artworkUrl}" alt="" />`
                          : html`<ha-icon .icon=${model.icon}></ha-icon>`}
                      </div>
                      <div class="row-meta">
                        <div class="row-title">${model.title}</div>
                        <div class="row-sub">${model.name}</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      class="compact-play-btn ${model.isPlaying ? "playing" : ""}"
                      aria-label="Play or Pause"
                      @click=${(ev: Event) => void this._togglePlayPause(model, ev)}
                    >
                      <ha-icon .icon=${model.isPlaying ? "mdi:pause" : "mdi:play"}></ha-icon>
                    </button>
                  </div>
                `
              : html``}
            <div class="hub-nav-wrap">
              <div class="popup-tabs" role="tablist">
                ${tabs.map(
                  (t) => html`
                    <button
                      type="button"
                      role="tab"
                      class="popup-tab ${currentTab === t.id ? "active-tab" : ""}"
                      aria-selected=${currentTab === t.id ? "true" : "false"}
                      @click=${() => {
                        this._markInteraction();
                        if (desktop) this._hubTab = t.id;
                        else this._mobileTab = t.id;
                      }}
                    >
                      <ha-ripple></ha-ripple>
                      <ha-icon .icon=${t.icon}></ha-icon>
                      <span>${t.label}</span>
                    </button>
                  `
                )}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    _renderSettingsSheet(model: ResolvedPlayerModel, scoped: boolean, palStyle: string): unknown {
      if (!this._settingsOpen || !this.hass) return html``;
      const { numbers, switches, selects, deviceNames } = getSpeakerSettingsEntities(this.hass, {
        entityId: model.hardwareEntityId || model.entityId,
        maEntityId: model.maEntityId,
        speakerGroupEntityId: model.groupCoordinatorId,
      });
      const prefixes = [model.name, model.stateObj?.attributes?.friendly_name, ...deviceNames];
      const hasMa = Boolean(model.isMass && model.maEntityId && this._maQueueInfo);
      const canAutoplay = Boolean(this._maQueueInfo && hasMassQueueService(this.hass, "set_autoplay"));
      const canCrossfade = Boolean(this._maQueueInfo && hasMassQueueService(this.hass, "set_crossfade"));

      return html`
        <div class="popup-overlay ${scoped ? "scoped" : "sub-sheet"}" style="${scoped ? "" : palStyle}" data-popup-kind="settings" @click=${(ev: Event) => { if (ev.target === ev.currentTarget) this._settingsOpen = false; }}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${() => { this._settingsOpen = false; }}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:tune"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>${model.name} Settings</h3>
                <div class="popup-header-sub">Audio EQ &amp; Music Assistant queue</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${hasMa && this._maQueueInfo
                ? html`
                    <div class="settings-group">
                      <div style="display:flex;align-items:center;justify-content:space-between;">
                        <span class="section-label">Music Assistant Queue</span>
                        ${this._maQueueInfo.smart_fades_active
                          ? html`<span class="mini-pill neutral">Smart Fades</span>`
                          : html``}
                      </div>
                      ${canAutoplay
                        ? html`
                            <div
                              class="surface-row clickable ${this._maQueueInfo.autoplay_enabled ? "active" : ""}"
                              @click=${async () => {
                                if (!this.hass || !model.maEntityId || !this._maQueueInfo) return;
                                const next = !this._maQueueInfo.autoplay_enabled;
                                this._maQueueInfo = { ...this._maQueueInfo, autoplay_enabled: next };
                                try {
                                  await setMassAutoplay(this.hass, model.maEntityId, next);
                                } catch {
                                  this._showToast("Could not update autoplay");
                                  this._maQueueInfo = await getMassQueueInfo(this.hass, model.maEntityId, true);
                                }
                              }}
                            >
                              <div class="row-leading">
                                <span class="row-icon"><ha-icon icon="mdi:infinity"></ha-icon></span>
                                <span class="row-title">Autoplay (Don't Stop the Music)</span>
                              </div>
                              <button type="button" class="m3-switch ${this._maQueueInfo.autoplay_enabled ? "on" : ""}" role="switch" aria-checked=${this._maQueueInfo.autoplay_enabled ? "true" : "false"}></button>
                            </div>
                          `
                        : html``}
                      ${canCrossfade
                        ? html`
                            <div
                              class="surface-row clickable ${this._maQueueInfo.crossfade_enabled ? "active" : ""}"
                              @click=${async () => {
                                if (!this.hass || !model.maEntityId || !this._maQueueInfo) return;
                                const next = !this._maQueueInfo.crossfade_enabled;
                                this._maQueueInfo = { ...this._maQueueInfo, crossfade_enabled: next };
                                try {
                                  await setMassCrossfade(this.hass, model.maEntityId, next);
                                } catch {
                                  this._showToast("Could not update crossfade");
                                  this._maQueueInfo = await getMassQueueInfo(this.hass, model.maEntityId, true);
                                }
                              }}
                            >
                              <div class="row-leading">
                                <span class="row-icon"><ha-icon icon="mdi:waveform"></ha-icon></span>
                                <span class="row-title">MA Queue Crossfade</span>
                              </div>
                              <button type="button" class="m3-switch ${this._maQueueInfo.crossfade_enabled ? "on" : ""}" role="switch" aria-checked=${this._maQueueInfo.crossfade_enabled ? "true" : "false"}></button>
                            </div>
                          `
                        : html``}
                    </div>
                  `
                : html``}

              ${numbers.length > 0
                ? html`
                    <div class="settings-group">
                      <span class="section-label">Equalizer &amp; Levels</span>
                      ${numbers.map((num) => {
                        const live = Number(num.state) || 0;
                        const val = this._dragValues[num.entity_id] !== undefined ? this._dragValues[num.entity_id] : live;
                        const min = Number(num.attributes.min ?? -10);
                        const max = Number(num.attributes.max ?? 10);
                        const step = Number(num.attributes.step ?? 1);
                        const pct = max > min ? Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100)) : 0;
                        const label = formatSpeakerSettingLabel(String(num.attributes.friendly_name || num.entity_id), prefixes);
                        const unit = String(num.attributes.unit_of_measurement || "");
                        return html`
                          <div class="slider-row">
                            <span class="slider-label">${label}</span>
                            <div class="slider-track">
                              <div class="slider-fill" style="width:${pct}%;"></div>
                              <input
                                type="range"
                                min="${min}"
                                max="${max}"
                                step="${step}"
                                .value=${String(val)}
                                class="dimmer-range"
                                aria-label="${label}"
                                @input=${(ev: Event) => {
                                  this._dragValues = {
                                    ...this._dragValues,
                                    [num.entity_id]: Number((ev.target as HTMLInputElement).value),
                                  };
                                }}
                                @change=${(ev: Event) => {
                                  const nv = Number((ev.target as HTMLInputElement).value);
                                  const nd = { ...this._dragValues };
                                  delete nd[num.entity_id];
                                  this._dragValues = nd;
                                  void this.hass?.callService("number", "set_value", {
                                    entity_id: num.entity_id,
                                    value: nv,
                                  });
                                }}
                              />
                            </div>
                            <span class="slider-val">${val > 0 && !unit ? `+${val}` : val}${unit}</span>
                          </div>
                        `;
                      })}
                    </div>
                  `
                : html``}

              ${switches.length > 0
                ? html`
                    <div class="settings-group">
                      <span class="section-label">Audio Features</span>
                      ${switches.map((sw) => {
                        const eff = this._optStates[sw.entity_id] ?? sw.state;
                        const on = eff === "on";
                        const label = formatSpeakerSettingLabel(String(sw.attributes.friendly_name || sw.entity_id), prefixes);
                        return html`
                          <div
                            class="surface-row clickable ${on ? "active" : ""}"
                            @click=${() => {
                              this._optStates = { ...this._optStates, [sw.entity_id]: on ? "off" : "on" };
                              void this.hass?.callService("switch", "toggle", { entity_id: sw.entity_id });
                            }}
                          >
                            <span class="row-title">${label}</span>
                            <button type="button" class="m3-switch ${on ? "on" : ""}" role="switch" aria-checked=${on ? "true" : "false"}></button>
                          </div>
                        `;
                      })}
                    </div>
                  `
                : html``}

              ${selects.length > 0
                ? html`
                    <div class="settings-group">
                      <span class="section-label">Audio Modes</span>
                      ${selects.map((sel) => {
                        const label = formatSpeakerSettingLabel(String(sel.attributes.friendly_name || sel.entity_id), prefixes);
                        const opts = Array.isArray(sel.attributes.options) ? sel.attributes.options : [];
                        return html`
                          <div class="surface-row">
                            <span class="row-title">${label}</span>
                            <select
                              class="m3-select"
                              .value=${sel.state}
                              @change=${(ev: Event) => {
                                void this.hass?.callService("select", "select_option", {
                                  entity_id: sel.entity_id,
                                  option: (ev.target as HTMLSelectElement).value,
                                });
                              }}
                            >
                              ${opts.map((o) => html`<option value="${o}" ?selected=${o === sel.state}>${o}</option>`)}
                            </select>
                          </div>
                        `;
                      })}
                    </div>
                  `
                : html``}

              ${!hasMa && numbers.length === 0 && switches.length === 0 && selects.length === 0
                ? html`<div class="empty-state">No adjustable settings found for ${model.name}.</div>`
                : html``}
            </div>
          </div>
        </div>
      `;
    }

    _renderDiscoverSheet(model: ResolvedPlayerModel, scoped: boolean, palStyle: string): unknown {
      if (!this._discoverOpen) return html``;
      return html`
        <div class="popup-overlay ${scoped ? "scoped" : "sub-sheet"}" style="${scoped ? "" : palStyle}" data-popup-kind="discover" @click=${(ev: Event) => { if (ev.target === ev.currentTarget) this._discoverOpen = false; }}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${() => { this._discoverOpen = false; }}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:radio-tower"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>Radio &amp; Similar Music</h3>
                <div class="popup-header-sub">${model.title}</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              <div class="chip-strip">
                ${model.rawTitle ? html`<button type="button" class="action-pill primary" @click=${() => void this._startRadio(model, "track")}>Song Radio</button>` : html``}
                ${model.rawArtist ? html`<button type="button" class="action-pill" @click=${() => void this._startRadio(model, "artist")}>Artist Radio</button>` : html``}
                ${model.rawAlbum ? html`<button type="button" class="action-pill" @click=${() => void this._startRadio(model, "album")}>Album Radio</button>` : html``}
              </div>

              <div class="popup-tabs cols-2">
                <button
                  type="button"
                  class="popup-tab inline ${this._discoverTab === "tracks" ? "active-tab" : ""}"
                  @click=${() => {
                    this._discoverTab = "tracks";
                    void this._openDiscover(model);
                  }}
                >
                  <ha-icon icon="mdi:playlist-music"></ha-icon>
                  <span>Similar Tracks</span>
                </button>
                <button
                  type="button"
                  class="popup-tab inline ${this._discoverTab === "artists" ? "active-tab" : ""}"
                  @click=${() => {
                    this._discoverTab = "artists";
                    void this._openDiscover(model);
                  }}
                >
                  <ha-icon icon="mdi:account-group"></ha-icon>
                  <span>Similar Artists</span>
                </button>
              </div>

              ${this._discoverLoading
                ? html`<div class="empty-state">Finding similar music...</div>`
                : this._discoverError
                  ? html`<div class="empty-state">${this._discoverError}</div>`
                  : this._discoverTab === "tracks"
                    ? html`
                        ${this._similarTracks.length > 0
                          ? html`
                              <div style="display:flex;justify-content:flex-end;">
                                <button
                                  type="button"
                                  class="text-action-btn"
                                  @click=${async () => {
                                    if (!this.hass || !model.maEntityId) return;
                                    const uris = this._similarTracks.map((t) => t.media_content_id);
                                    const res = await playMassTracksProgressive(this.hass, model.maEntityId, uris, "add");
                                    this._discoverOpen = false;
                                    this._showToast(`Queued ${res.queued} similar tracks`);
                                  }}
                                >
                                  Queue All (${this._similarTracks.length})
                                </button>
                              </div>
                            `
                          : html``}
                        ${this._similarTracks.map(
                          (t) => html`
                            <div class="media-list-row">
                              <button
                                type="button"
                                class="media-row-main"
                                @click=${async () => {
                                  if (!this.hass || !model.maEntityId) return;
                                  await playMassMedia(this.hass, model.maEntityId, t.media_content_id, "track", "next");
                                  this._showToast(`Queued next: ${t.media_title}`);
                                }}
                              >
                                <div class="row-thumb">
                                  ${t.local_image_encoded || t.media_image
                                    ? html`<img src="${t.local_image_encoded || t.media_image}" alt="" loading="lazy" />`
                                    : html`<ha-icon icon="mdi:music-note"></ha-icon>`}
                                </div>
                                <div class="row-meta">
                                  <div class="row-title">${t.media_title}</div>
                                  <div class="row-sub">${t.media_artist || ""}</div>
                                </div>
                              </button>
                              <ha-icon icon="mdi:plus" style="--mdc-icon-size:18px;color:var(--mp-on-muted, var(--m3-on-surface-variant));"></ha-icon>
                            </div>
                          `
                        )}
                      `
                    : html`
                        <div class="browse-grid">
                          ${this._similarArtists.map(
                            (a) => html`
                              <button
                                type="button"
                                class="browse-card"
                                @click=${async () => {
                                  if (!this.hass || !model.maEntityId) return;
                                  await startRadioMix(this.hass, model.entityId, model.maEntityId, a.uri, "artist");
                                  this._discoverOpen = false;
                                  this._showToast(`Started ${a.name} Radio`);
                                }}
                              >
                                <div class="browse-art">
                                  ${a.image
                                    ? html`<img src="${a.image}" alt="" loading="lazy" />`
                                    : html`<ha-icon icon="mdi:account-music"></ha-icon>`}
                                </div>
                                <div class="browse-text">
                                  <div class="row-title">${a.name}</div>
                                  <div class="row-sub">Start radio</div>
                                </div>
                              </button>
                            `
                          )}
                        </div>
                      `}
            </div>
          </div>
        </div>
      `;
    }

    _renderRoomSwitcherSheet(model: ResolvedPlayerModel, allRooms: NormalizedRoomConfig[], scoped: boolean, palStyle: string): unknown {
      if (!this._roomSwitcherOpen) return html``;
      const roomModels = allRooms.map((entry) => resolvePlayerModel(this.hass, entry));
      const playingCount = roomModels.filter((m) => m.isPlaying).length;
      return html`
        <div class="popup-overlay ${scoped ? "scoped" : "sub-sheet"}" style="${scoped ? "" : palStyle}" data-popup-kind="roomSwitcher" @click=${(ev: Event) => { if (ev.target === ev.currentTarget) this._roomSwitcherOpen = false; }}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${() => { this._roomSwitcherOpen = false; }}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:speaker-multiple"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>Switch Active Room</h3>
                <div class="popup-header-sub">${playingCount > 0 ? `${playingCount} playing · ` : ""}${allRooms.length} rooms</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${roomModels.map((m) => {
                const active = m.entityId === model.entityId;
                const statusLabel = m.isPlaying
                  ? "Playing"
                  : m.isPaused
                    ? "Paused"
                    : m.state.charAt(0).toUpperCase() + m.state.slice(1);
                const subText =
                  (m.isPlaying || m.isPaused) && m.rawTitle
                    ? [m.rawTitle, m.rawArtist].filter(Boolean).join(" · ")
                    : statusLabel;
                return html`
                  <div
                    class="surface-row clickable ${active ? "active" : ""}"
                    @click=${() => {
                      this._markInteraction();
                      this._setActiveEntity(m.entityId, true);
                      this._mixerOpen = false;
                      this._roomSwitcherOpen = false;
                    }}
                  >
                    <div class="row-leading">
                      <div class="row-thumb">
                        ${m.artworkUrl
                          ? html`<img src="${m.artworkUrl}" alt="" />`
                          : html`<ha-icon .icon=${m.icon}></ha-icon>`}
                      </div>
                      <div class="row-meta">
                        <div class="room-title-row">
                          <div class="row-title">${m.name}</div>
                          ${active ? html`<span class="mini-pill">Active</span>` : html``}
                        </div>
                        <div class="row-sub">${subText}</div>
                      </div>
                    </div>
                    <div class="room-row-actions">
                      <span class="mini-pill ${m.isPlaying ? "playing" : "neutral"}">${statusLabel}</span>
                      <button
                        type="button"
                        class="icon-circle-btn sm ${m.isPlaying ? "active" : "filled"}"
                        aria-label="${m.isPlaying ? "Pause" : "Play"} ${m.name}"
                        title="${m.isPlaying ? "Pause" : "Play"}"
                        ?disabled=${m.state === "unavailable"}
                        @click=${(ev: Event) => void this._togglePlayPause(m, ev)}
                      >
                        <ha-ripple></ha-ripple>
                        <ha-icon .icon=${m.isPlaying ? "mdi:pause" : "mdi:play"}></ha-icon>
                      </button>
                    </div>
                  </div>
                `;
              })}
            </div>
          </div>
        </div>
      `;
    }

    _renderTransferSheet(model: ResolvedPlayerModel, scoped: boolean, palStyle: string): unknown {
      if (!this._transferOpen || !this.hass || !model.maEntityId) return html``;
      const targets = getMassTransferTargets(this.hass, model.maEntityId);
      return html`
        <div class="popup-overlay ${scoped ? "scoped" : "sub-sheet"}" style="${scoped ? "" : palStyle}" data-popup-kind="transfer" @click=${(ev: Event) => { if (ev.target === ev.currentTarget) this._transferOpen = false; }}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${() => { this._transferOpen = false; }}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:transfer"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>Transfer Queue</h3>
                <div class="popup-header-sub">From ${model.name}</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${targets.length === 0
                ? html`<div class="empty-state">No other Music Assistant players available.</div>`
                : targets.map(
                    (t) => html`
                      <div
                        class="surface-row clickable"
                        @click=${async () => {
                          if (!this.hass || !model.maEntityId) return;
                          await transferMaQueue(this.hass, model.maEntityId, t.entityId);
                          this._transferOpen = false;
                          this._showToast(`Transferred queue to ${t.name}`);
                        }}
                      >
                        <div class="row-leading">
                          <span class="row-icon"><ha-icon icon="mdi:speaker"></ha-icon></span>
                          <span class="row-title">${t.name}</span>
                        </div>
                        <ha-icon icon="mdi:chevron-right"></ha-icon>
                      </div>
                    `
                  )}
            </div>
          </div>
        </div>
      `;
    }

    _renderFullPopup(
      model: ResolvedPlayerModel,
      peers: GroupablePeer[],
      allRooms: NormalizedRoomConfig[]
    ): unknown {
      if (!this._popupOpen) return html``;
      const palStyle = paletteToInlineStyle(this._artworkPalette);
      return html`
        <div
          class="popup-overlay"
          data-popup-kind="full"
          style="${palStyle}"
          @click=${(ev: Event) => {
            if (ev.target === ev.currentTarget) this._popupOpen = false;
          }}
        >
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button
                type="button"
                class="close-button"
                aria-label="Close"
                @click=${() => {
                  this._popupOpen = false;
                }}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-title-stack">
                <h3>${model.name}</h3>
                <div class="popup-header-sub">${model.title}</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${this._renderNowPlayingPane(model, peers, allRooms, false)}
            </div>
          </div>
        </div>
      `;
    }

    render(): unknown {
      if (!this.config || !this.hass) return html``;
      const allRooms = getNormalizedRooms(this.config);
      const model = this._getActiveModel();
      if (!model) return html``;
      const peers = resolveGroupablePeers(this.hass, model, this.config, allRooms);
      const layout = this._getLayout();
      const mode = this.config.mode || "card";
      const palStyle = this.config.use_art_colors !== false ? paletteToInlineStyle(this._artworkPalette) : "";
      const heightCss =
        layout === "hub" && this.config.height
          ? `height:${typeof this.config.height === "number" ? `${this.config.height}px` : this.config.height};`
          : layout === "hub" && mode === "card"
            ? "height:700px;"
            : "";

      const classes = [
        "mp-card",
        `layout-${layout}`,
        `mode-${mode}`,
        this.config.use_art_colors !== false && this._artworkPalette ? "has-art-palette" : "",
        this.config.options?.transparent_background_on_home ? "transparent-home" : "",
      ]
        .filter(Boolean)
        .join(" ");

      const scopedSheets = layout === "hub" && !this._popupOpen;
      const subSheets = html`
        ${this._renderRoomSwitcherSheet(model, allRooms, scopedSheets, palStyle)}
        ${this._renderTransferSheet(model, scopedSheets, palStyle)}
        ${this._renderSettingsSheet(model, scopedSheets, palStyle)}
        ${this._renderDiscoverSheet(model, scopedSheets, palStyle)}
      `;

      return html`
        <ha-card class="${classes}" style="${palStyle}${palStyle ? ";" : ""}${heightCss}">
          ${layout === "hub"
            ? this._renderHubCard(model, peers, allRooms)
            : layout === "mini"
              ? this._renderMiniCard(model, peers)
              : this._renderCompactCard(model, peers)}
          ${scopedSheets ? subSheets : html``}
        </ha-card>
        ${this._renderFullPopup(model, peers, allRooms)}
        ${scopedSheets ? html`` : subSheets}
        <div class="toast ${this._toastVisible ? "show" : ""}" role="status" aria-live="polite">
          ${this._toastMessage}
        </div>
      `;
    }
  };
}

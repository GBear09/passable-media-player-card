export type HassEntityAttributes = Record<string, unknown> & {
  friendly_name?: string;
  icon?: string;
  device_class?: string;
  supported_features?: number;
  volume_level?: number;
  is_volume_muted?: boolean;
  media_title?: string;
  media_artist?: string;
  media_album_name?: string;
  media_series_title?: string;
  media_content_id?: string;
  media_content_type?: string;
  media_duration?: number;
  media_position?: number;
  media_position_updated_at?: string;
  entity_picture?: string;
  entity_picture_local?: string;
  shuffle?: boolean;
  repeat?: "off" | "all" | "one" | string;
  source?: string;
  source_list?: string[];
  app_name?: string;
  app_id?: string;
  group_members?: string[];
  mass_player_type?: string;
  active_queue?: string;
  min?: number;
  max?: number;
  step?: number;
  unit_of_measurement?: string;
  options?: string[];
};

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: HassEntityAttributes;
  last_changed?: string;
  last_updated?: string;
}

export interface HassEntityRegistryEntry {
  entity_id?: string;
  device_id?: string | null;
  area_id?: string | null;
  platform?: string;
  hidden?: boolean;
  hidden_by?: string | null;
  disabled_by?: string | null;
  entity_category?: string | null;
}

export interface HassDeviceRegistryEntry {
  id?: string;
  name?: string | null;
  name_by_user?: string | null;
  area_id?: string | null;
  identifiers?: Array<[string, string]>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryEntry>;
  devices?: Record<string, HassDeviceRegistryEntry>;
  areas?: Record<string, { area_id?: string; name?: string }>;
  services?: Record<string, Record<string, unknown>>;
  themes?: { darkMode?: boolean };
  language?: string;
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: { entity_id?: string | string[] }
  ) => Promise<unknown>;
  callWS?: <T = unknown>(msg: Record<string, unknown>) => Promise<T>;
  callApi?: <T = unknown>(method: string, path: string, data?: unknown) => Promise<T>;
  hassUrl?: (path: string) => string;
}

export type CardLayout = "auto" | "hub" | "compact" | "mini";
export type ResolvedLayout = "hub" | "compact" | "mini";
export type CardMode = "card" | "panel" | "in-card";
export type HubTab = "queue" | "search" | "browse" | "rooms" | "now";
export type CompactDrawer = "" | "link" | "queue" | "search" | "browse";
export type MaEnqueueMode = "play" | "replace" | "next" | "replace_next" | "add";
export type MaFilterType = "all" | "track" | "album" | "artist" | "playlist" | "radio";

export interface MediaBrowserEntry {
  entity_id: string;
  name?: string | null;
}

export interface RoomPlayerConfig {
  entity_id?: string;
  entity?: string;
  name?: string | null;
  ma_entity_id?: string | null;
  ma_favorite_button_entity_id?: string | null;
  speaker_group_entity_id?: string | null;
  can_be_grouped?: boolean | null;
  media_browser?: MediaBrowserEntry[] | { enabled?: boolean; entity_id?: string | null } | null;
}

export interface NormalizedRoomConfig {
  entity_id: string;
  name?: string | null;
  ma_entity_id?: string | null;
  ma_favorite_button_entity_id?: string | null;
  speaker_group_entity_id?: string | null;
  can_be_grouped: boolean;
  media_browser_entity_id?: string | null;
}

export interface CardOptionsConfig {
  player_is_active_when?: "playing" | "playing_or_paused";
  show_volume_step_buttons?: boolean;
  use_volume_up_down_for_step_buttons?: boolean;
  always_show_power_button?: boolean | null;
  hide_when_off?: boolean | null;
  hide_when_group_child?: boolean | null;
  default_tab?: HubTab | "massive" | "speaker-grouping" | "media-browser";
  transparent_background_on_home?: boolean;
  hide_selected_player_header?: boolean;
  skip_controls?: "auto" | "always" | "never";
  skip_backward_seconds?: number;
  skip_forward_seconds?: number;
}

export interface PassableMediaPlayerCardConfig {
  type?: string;
  layout?: CardLayout;
  size?: "large" | "compact";
  mode?: CardMode;
  height?: number | string;
  entity_id?: string;
  entity?: string;
  name?: string | null;
  ma_entity_id?: string | null;
  ma_favorite_button_entity_id?: string | null;
  speaker_group?: {
    entity_id?: string | null;
    entities?: Array<string | { entity: string; name?: string | null }>;
  };
  entities?: Array<string | { entity: string; name?: string | null }>;
  media_players?: Array<string | RoomPlayerConfig>;
  media_browser?: MediaBrowserEntry[] | { enabled?: boolean; entity_id?: string | null } | null;
  use_art_colors?: boolean;
  tap_opens_popup?: boolean;
  disable_player_focus_switching?: boolean;
  options?: CardOptionsConfig;
}

export interface ResolvedPlayerModel {
  config: NormalizedRoomConfig;
  entityId: string;
  name: string;
  shortName: string;
  state: string;
  isOn: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  isTv: boolean;
  stateObj: HassEntity | null;
  maEntityId: string | null;
  maState: HassEntity | null;
  hardwareEntityId: string | null;
  isMass: boolean;
  isMaTrackSynced: boolean;
  favoriteButtonId: string | null;
  groupCoordinatorId: string;
  groupMembers: string[];
  isGroupChild: boolean;
  supportsGrouping: boolean;
  supportsPower: boolean;
  preferMaPlayback: boolean;
  queueEntityId: string;
  browserEntityId: string | null;
  title: string;
  subtitle: string;
  rawTitle: string;
  rawArtist: string;
  rawAlbum: string;
  artworkUrl: string;
  duration: number;
  position: number;
  positionUpdatedAt: string | null;
  volumePct: number | null;
  muted: boolean;
  shuffle: boolean;
  repeat: "off" | "all" | "one";
  source: string;
  sourceList: string[];
  supportedFeatures: number;
  icon: string;
}

export interface GroupablePeer {
  entityId: string;
  name: string;
  shortName: string;
  state: string;
  volumePct: number;
  muted: boolean;
  isSelf: boolean;
  isGrouped: boolean;
}

export interface SpeakerSettingsEntitiesResult {
  numbers: HassEntity[];
  switches: HassEntity[];
  selects: HassEntity[];
  deviceNames: string[];
}

export interface MassPlayerInfo {
  available?: boolean;
  entries?: {
    music_assistant?: string;
    mass_queue?: string;
  };
  queue_id?: string | null;
  player_id?: string;
  can_group_with?: string[];
  synced_to?: string | null;
}

export interface MassQueueInfo {
  autoplay_enabled: boolean;
  crossfade_enabled: boolean;
  display_name?: string;
  ended?: boolean;
  flow_mode?: boolean;
  playback_speed?: number;
  smart_fades_active?: boolean;
  smart_shuffle_active?: boolean;
}

export interface QueueItem {
  id: string;
  title: string;
  artist?: string;
  album?: string;
  artworkUrl?: string;
  uri?: string;
  duration?: number;
  favorite?: boolean;
  isPlaying: boolean;
  isFirst: boolean;
  isLast: boolean;
  canMoveUp: boolean;
  playlistIndex: number;
}

export interface MassMediaItem {
  item_id?: string;
  name: string;
  uri: string;
  media_type: string;
  image?: string | null;
  artist?: string;
  album?: string;
  duration?: number;
  favorite?: boolean;
}

export interface MassRecommendationFolder {
  name: string;
  item_id?: string;
  uri?: string;
  items: MassMediaItem[];
}

export interface MassTrackItem {
  media_title: string;
  media_content_id: string;
  duration?: number;
  media_image?: string;
  local_image_encoded?: string;
  favorite?: boolean;
  media_album_name?: string;
  media_artist?: string;
}

export interface MassSimilarArtist {
  uri: string;
  name: string;
  image?: string | null;
  favorite?: boolean;
}

export interface HaBrowseItem {
  title: string;
  media_class: string;
  media_content_type: string;
  media_content_id: string;
  children_media_class?: string | null;
  can_play: boolean;
  can_expand: boolean;
  thumbnail?: string | null;
  children?: HaBrowseItem[];
}

export interface ArtworkPalette {
  url: string;
  dark: boolean;
  bg: string;
  surface: string;
  surfaceHigh: string;
  surfaceHighest: string;
  accent: string;
  onBg: string;
  onMuted: string;
  trackBg: string;
  outline: string;
  primaryContainer: string;
  onPrimaryContainer: string;
}

export const MediaPlayerFeature = {
  PAUSE: 1,
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  PREVIOUS_TRACK: 16,
  NEXT_TRACK: 32,
  TURN_ON: 128,
  TURN_OFF: 256,
  PLAY_MEDIA: 512,
  VOLUME_STEP: 1024,
  SELECT_SOURCE: 2048,
  STOP: 4096,
  CLEAR_PLAYLIST: 8192,
  PLAY: 16384,
  SHUFFLE_SET: 32768,
  BROWSE_MEDIA: 131072,
  REPEAT_SET: 262144,
  GROUPING: 524288,
} as const;

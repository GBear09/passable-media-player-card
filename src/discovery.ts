import {
  GroupablePeer,
  HassEntity,
  HassEntityRegistryEntry,
  HomeAssistant,
  MediaPlayerFeature,
  NormalizedRoomConfig,
  PassableMediaPlayerCardConfig,
  ResolvedLayout,
  ResolvedPlayerModel,
  RoomPlayerConfig,
  SpeakerSettingsEntitiesResult,
} from "./types";

const KNOWN_SPEAKER_SETTING_SUFFIXES = new Set([
  "audio_delay",
  "balance",
  "bass",
  "treble",
  "sub_gain",
  "subwoofer_gain",
  "subwoofer_level",
  "surround_level",
  "music_surround_level",
  "dialog_level",
  "center_level",
  "height_level",
  "crossfade",
  "loudness",
  "night_sound",
  "night_mode",
  "speech_enhancement",
  "dialog_enhancer",
  "subwoofer_enabled",
  "surround_enabled",
  "surround_music_full_volume",
  "tv_autoplay",
  "ungroup_on_autoplay",
  "touch_controls",
  "status_light",
  "bass_boost",
  "dynamic_volume",
  "dynamic_eq",
  "pure_direct",
  "sound_mode",
  "equalizer",
  "eq_preset",
  "audio_mode",
  "listening_mode",
]);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function cleanSpeakerName(name: string): string {
  return name.replace(/\s*\(MA\)\s*$/i, "").trim() || name;
}

export function shortenRoomLabel(name: string): string {
  const cleaned = cleanSpeakerName(name);
  return cleaned
    .replace(/\bLiving Room\b/i, "Living Rm")
    .replace(/\bDining Room\b/i, "Dining Rm")
    .replace(/\bMaster Bedroom\b/i, "Master Bed")
    .replace(/\b's Room\b/i, "'s")
    .replace(/\b Speaker\b/i, "")
    .trim();
}

export function resolveCardLayout(config: PassableMediaPlayerCardConfig): ResolvedLayout {
  if (config.layout === "hub" || config.layout === "compact" || config.layout === "mini") {
    return config.layout;
  }
  const type = String(config.type || "").toLowerCase();
  if (type.includes("chip-media-player-group")) return "mini";
  if (config.size === "compact") return "compact";
  if (Array.isArray(config.media_players) && config.media_players.length > 1) return "hub";
  if (type.includes("multi-media-player") || type.includes("massive-media-player")) {
    return Array.isArray(config.media_players) && config.media_players.length > 0 ? "hub" : "compact";
  }
  return "compact";
}

function extractBrowserEntityId(
  mb: RoomPlayerConfig["media_browser"]
): string | null {
  if (!mb) return null;
  if (Array.isArray(mb)) return mb[0]?.entity_id || null;
  if (typeof mb === "object" && mb.enabled !== false && mb.entity_id) {
    return mb.entity_id;
  }
  return null;
}

export function normalizeRoomEntry(
  raw: string | RoomPlayerConfig,
  fallback?: PassableMediaPlayerCardConfig
): NormalizedRoomConfig | null {
  if (typeof raw === "string") {
    const id = raw.trim();
    if (!id) return null;
    return {
      entity_id: id,
      name: null,
      can_be_grouped: true,
      media_browser_entity_id: null,
    };
  }
  const id = (raw.entity_id || raw.entity || "").trim();
  if (!id) return null;
  return {
    entity_id: id,
    name: raw.name ?? null,
    ma_entity_id: raw.ma_entity_id ?? fallback?.ma_entity_id ?? null,
    ma_favorite_button_entity_id:
      raw.ma_favorite_button_entity_id ?? fallback?.ma_favorite_button_entity_id ?? null,
    speaker_group_entity_id:
      raw.speaker_group_entity_id ?? fallback?.speaker_group?.entity_id ?? null,
    can_be_grouped: raw.can_be_grouped !== false,
    media_browser_entity_id:
      extractBrowserEntityId(raw.media_browser) ??
      extractBrowserEntityId(fallback?.media_browser) ??
      null,
  };
}

export function getNormalizedRooms(config: PassableMediaPlayerCardConfig): NormalizedRoomConfig[] {
  const out: NormalizedRoomConfig[] = [];
  if (Array.isArray(config.media_players) && config.media_players.length > 0) {
    for (const item of config.media_players) {
      const norm = normalizeRoomEntry(item);
      if (norm) out.push(norm);
    }
  }
  if (out.length === 0) {
    const primary = normalizeRoomEntry(
      {
        entity_id: config.entity_id || config.entity,
        name: config.name,
        ma_entity_id: config.ma_entity_id,
        ma_favorite_button_entity_id: config.ma_favorite_button_entity_id,
        speaker_group_entity_id: config.speaker_group?.entity_id,
        can_be_grouped: true,
        media_browser: config.media_browser,
      },
      config
    );
    if (primary) out.push(primary);
  }
  return out;
}

export function isMassEntity(
  entityId: string,
  stateObj?: HassEntity | null,
  regEntry?: HassEntityRegistryEntry | null
): boolean {
  if (!entityId) return false;
  if (regEntry?.platform === "music_assistant") return true;
  if (/_ma$/i.test(entityId)) return true;
  if (stateObj?.attributes?.mass_player_type !== undefined) return true;
  if (stateObj?.attributes?.app_id === "music_assistant") return true;
  return false;
}

function getBasePlayerSlug(entityId: string): string {
  return entityId.replace(/^media_player\./i, "").replace(/_ma$/i, "");
}

function resolveAutoMaEntityId(
  hass: HomeAssistant,
  entry: NormalizedRoomConfig
): string | null {
  const states = hass.states || {};
  const entities = hass.entities || {};

  if (entry.ma_entity_id && states[entry.ma_entity_id]) {
    return entry.ma_entity_id;
  }
  if (isMassEntity(entry.entity_id, states[entry.entity_id], entities[entry.entity_id])) {
    return entry.entity_id;
  }
  const suffixCandidate = `${entry.entity_id}_ma`;
  if (states[suffixCandidate]) {
    return suffixCandidate;
  }
  const reg = entities[entry.entity_id];
  if (reg?.device_id) {
    const sibling = Object.keys(entities).find(
      (eid) =>
        eid.startsWith("media_player.") &&
        eid !== entry.entity_id &&
        entities[eid]?.device_id === reg.device_id &&
        entities[eid]?.platform === "music_assistant" &&
        states[eid]
    );
    if (sibling) return sibling;
  }
  return entry.ma_entity_id || null;
}

function resolveAutoFavoriteButtonId(
  hass: HomeAssistant,
  entry: NormalizedRoomConfig,
  maEntityId: string | null
): string | null {
  const states = hass.states || {};
  if (entry.ma_favorite_button_entity_id && states[entry.ma_favorite_button_entity_id]) {
    return entry.ma_favorite_button_entity_id;
  }
  const base = getBasePlayerSlug(maEntityId || entry.entity_id);
  if (!base) return null;
  const candidates = [
    `button.${base}_ma_favorite_current_song`,
    `button.${base}_favorite_current_song`,
  ];
  for (const cid of candidates) {
    if (states[cid]) return cid;
  }
  return entry.ma_favorite_button_entity_id || null;
}

export function getPlaybackPosition(model: {
  isPlaying: boolean;
  position: number;
  duration: number;
  positionUpdatedAt: string | null;
}): number {
  if (!model.isPlaying || !model.positionUpdatedAt || model.duration <= 0) {
    return Math.max(0, Math.min(model.duration || model.position, model.position));
  }
  const updatedMs = new Date(model.positionUpdatedAt).getTime();
  if (!Number.isFinite(updatedMs)) return model.position;
  const delta = Math.max(0, (Date.now() - updatedMs) / 1000);
  return Math.min(model.duration, Math.max(0, model.position + delta));
}

export function resolvePlayerModel(
  hass: HomeAssistant | null | undefined,
  entry: NormalizedRoomConfig
): ResolvedPlayerModel {
  const states = hass?.states || {};
  const entities = hass?.entities || {};
  const stateObj = states[entry.entity_id] || null;
  const attrs = stateObj?.attributes || {};

  const maEntityId = hass ? resolveAutoMaEntityId(hass, entry) : entry.ma_entity_id || null;
  const maState = maEntityId ? states[maEntityId] || null : null;
  const maAttrs = maState?.attributes || {};

  const isPrimaryMa = isMassEntity(entry.entity_id, stateObj, entities[entry.entity_id]);
  let hardwareEntityId: string | null = isPrimaryMa ? null : entry.entity_id;
  if (!hardwareEntityId) {
    const hwCandidate = `media_player.${getBasePlayerSlug(entry.entity_id)}`;
    if (hwCandidate !== entry.entity_id && states[hwCandidate]) {
      hardwareEntityId = hwCandidate;
    }
  }

  const isMass = Boolean(
    maEntityId && (isPrimaryMa || maState || entry.ma_entity_id)
  );
  const favoriteButtonId = hass
    ? resolveAutoFavoriteButtonId(hass, entry, maEntityId)
    : entry.ma_favorite_button_entity_id || null;

  const isTv = attrs.device_class === "tv";
  const groupCoordinatorId = entry.speaker_group_entity_id || entry.entity_id;
  const groupState = states[groupCoordinatorId] || stateObj;
  const groupMembers = Array.isArray(groupState?.attributes?.group_members)
    ? (groupState!.attributes.group_members as string[])
    : [];
  const isGroupChild =
    groupMembers.length > 1 && groupMembers[0] !== groupCoordinatorId;

  const supportedFeatures = Number(attrs.supported_features ?? 0);
  const supportsPower =
    (supportedFeatures & (MediaPlayerFeature.TURN_ON | MediaPlayerFeature.TURN_OFF)) !== 0;
  const groupFeatures = Number(groupState?.attributes?.supported_features ?? supportedFeatures);
  const supportsGrouping =
    !isTv &&
    entry.can_be_grouped !== false &&
    (groupFeatures & MediaPlayerFeature.GROUPING) !== 0;

  const state = stateObj?.state || "unavailable";
  const isOn = state !== "off" && state !== "unavailable" && state !== "unknown" && state !== "standby";
  const isPlaying = state === "playing";
  const isPaused = state === "paused";

  const rawTitle = String(attrs.media_title || maAttrs.media_title || "").trim();
  const rawArtist = String(attrs.media_artist || maAttrs.media_artist || "").trim();
  const rawAlbum = String(attrs.media_album_name || maAttrs.media_album_name || "").trim();

  const friendlyName = cleanSpeakerName(
    String(entry.name || attrs.friendly_name || entry.entity_id.replace(/^media_player\./, ""))
  );

  let title = rawTitle;
  let subtitle = "";
  if (!title) {
    if (state === "unavailable") title = "Unavailable";
    else if (state === "off" || state === "standby") title = "Off";
    else if (state === "idle") title = "Idle";
    else if (isPlaying) title = "Playing";
    else if (isPaused) title = "Paused";
    else title = state.charAt(0).toUpperCase() + state.slice(1);
    subtitle = isTv ? String(attrs.source || friendlyName) : friendlyName;
  } else if (isTv) {
    subtitle = [attrs.app_name || attrs.source, attrs.media_series_title]
      .filter(Boolean)
      .join(" · ");
  } else {
    subtitle = [rawArtist, rawAlbum].filter(Boolean).join(" • ");
  }

  const isMaTrackSynced = Boolean(
    isMass &&
      maAttrs.media_content_id &&
      (!attrs.media_title || maAttrs.media_title === attrs.media_title)
  );

  const hwContentId = typeof attrs.media_content_id === "string" ? attrs.media_content_id : "";
  const isMaStreamUrl = /^https?:\/\/[^/]+:\d+\/(?:single|flow|multi)\//i.test(hwContentId);
  const isMaPlaylist = String(attrs.media_playlist || "").toLowerCase() === "music assistant";
  const maIsActive = maState?.state === "playing" || maState?.state === "paused";
  const usingMaFallbackTrack =
    !attrs.media_title && Boolean(maAttrs.media_title || maAttrs.media_content_id);
  const preferMaPlayback = Boolean(
    isMass &&
      maEntityId &&
      (maIsActive ||
        isMaPlaylist ||
        isMaStreamUrl ||
        usingMaFallbackTrack ||
        (isMaTrackSynced && Boolean(maAttrs.media_content_id)))
  );

  const shuffle =
    isMass && maAttrs.shuffle !== undefined
      ? Boolean(maAttrs.shuffle)
      : Boolean(attrs.shuffle);

  const repeatRaw =
    isMass && maAttrs.repeat !== undefined ? maAttrs.repeat : attrs.repeat;
  const repeat: "off" | "all" | "one" =
    repeatRaw === "one" || repeatRaw === "all" ? repeatRaw : "off";

  const picRaw = String(
    attrs.entity_picture_local ||
      attrs.entity_picture ||
      maAttrs.entity_picture_local ||
      maAttrs.entity_picture ||
      ""
  );
  const artworkUrl =
    picRaw && hass?.hassUrl && picRaw.startsWith("/")
      ? hass.hassUrl(picRaw)
      : picRaw;

  const duration =
    typeof attrs.media_duration === "number" && attrs.media_duration > 0
      ? attrs.media_duration
      : typeof maAttrs.media_duration === "number" && maAttrs.media_duration > 0
        ? maAttrs.media_duration
        : 0;
  const position =
    typeof attrs.media_position === "number"
      ? attrs.media_position
      : typeof maAttrs.media_position === "number"
        ? maAttrs.media_position
        : 0;
  const positionUpdatedAt =
    typeof attrs.media_position_updated_at === "string"
      ? attrs.media_position_updated_at
      : typeof maAttrs.media_position_updated_at === "string"
        ? maAttrs.media_position_updated_at
        : null;

  const volRaw =
    attrs.volume_level !== undefined
      ? attrs.volume_level
      : groupState?.attributes?.volume_level;
  const volumePct =
    typeof volRaw === "number" && Number.isFinite(volRaw)
      ? Math.round(Math.max(0, Math.min(1, volRaw)) * 100)
      : null;

  const muted = Boolean(attrs.is_volume_muted ?? groupState?.attributes?.is_volume_muted);
  const sourceList = Array.isArray(attrs.source_list)
    ? attrs.source_list.map((s) => String(s))
    : [];
  const source = String(attrs.source || attrs.app_name || "");

  const queueEntityId = isMass && maEntityId ? maEntityId : entry.entity_id;
  const browserEntityId = isTv
    ? null
    : entry.media_browser_entity_id || maEntityId || (
        (supportedFeatures & MediaPlayerFeature.BROWSE_MEDIA) !== 0
          ? entry.entity_id
          : null
      );

  const icon = String(
    attrs.icon || (isTv ? "mdi:television" : "mdi:speaker")
  );

  return {
    config: entry,
    entityId: entry.entity_id,
    name: friendlyName,
    shortName: shortenRoomLabel(friendlyName),
    state,
    isOn,
    isPlaying,
    isPaused,
    isTv,
    stateObj,
    maEntityId,
    maState,
    hardwareEntityId,
    isMass,
    isMaTrackSynced,
    favoriteButtonId,
    groupCoordinatorId,
    groupMembers,
    isGroupChild,
    supportsGrouping,
    supportsPower,
    preferMaPlayback,
    queueEntityId,
    browserEntityId,
    title,
    subtitle,
    rawTitle,
    rawArtist,
    rawAlbum,
    artworkUrl,
    duration,
    position,
    positionUpdatedAt,
    volumePct,
    muted,
    shuffle,
    repeat,
    source,
    sourceList,
    supportedFeatures,
    icon,
  };
}

export function resolveGroupablePeers(
  hass: HomeAssistant | null | undefined,
  activeModel: ResolvedPlayerModel,
  config: PassableMediaPlayerCardConfig,
  allRooms: NormalizedRoomConfig[]
): GroupablePeer[] {
  if (!hass?.states || !activeModel.supportsGrouping) return [];
  const states = hass.states;
  const entities = hass.entities || {};
  const coordId = activeModel.groupCoordinatorId;
  const coordMembers = new Set<string>(activeModel.groupMembers);
  coordMembers.add(coordId);

  const toPeer = (entityId: string, customName?: string | null): GroupablePeer | null => {
    const st = states[entityId];
    if (!st || st.state === "unavailable") return null;
    const rawName = String(customName || st.attributes?.friendly_name || entityId);
    const cleaned = cleanSpeakerName(rawName);
    const vol = typeof st.attributes?.volume_level === "number"
      ? Math.round(Math.max(0, Math.min(1, st.attributes.volume_level)) * 100)
      : 0;
    const isSelf = entityId === coordId;
    return {
      entityId,
      name: cleaned,
      shortName: shortenRoomLabel(cleaned),
      state: st.state,
      volumePct: vol,
      muted: Boolean(st.attributes?.is_volume_muted),
      isSelf,
      isGrouped: isSelf || coordMembers.has(entityId),
    };
  };

  const peers: GroupablePeer[] = [];
  const seen = new Set<string>();
  const addPeer = (entityId: string, customName?: string | null) => {
    if (seen.has(entityId)) return;
    const peer = toPeer(entityId, customName);
    if (peer) {
      seen.add(entityId);
      peers.push(peer);
    }
  };

  if (allRooms.length > 1) {
    // Hub mode: use configured groupable rooms
    addPeer(coordId, activeModel.name);
    for (const room of allRooms) {
      if (room.can_be_grouped === false) continue;
      const gId = room.speaker_group_entity_id || room.entity_id;
      const gSt = states[gId];
      if (!gSt || gSt.attributes?.device_class === "tv") continue;
      const feat = Number(gSt.attributes?.supported_features ?? 0);
      if ((feat & MediaPlayerFeature.GROUPING) === 0) continue;
      addPeer(gId, room.name);
    }
  } else {
    // Compact / mini / room-popup mode: explicit list or auto-discover matching platform peers
    const explicitList =
      config.speaker_group?.entities?.length
        ? config.speaker_group.entities
        : config.entities?.length
          ? config.entities
          : null;

    addPeer(coordId, activeModel.name);

    if (explicitList && explicitList.length > 0) {
      for (const item of explicitList) {
        const eid = typeof item === "string" ? item : item?.entity;
        const customName = typeof item === "string" ? null : item?.name;
        if (eid) addPeer(eid, customName);
      }
    } else {
      const coordPlatform = entities[coordId]?.platform;
      const coordIsMass = isMassEntity(coordId, states[coordId], entities[coordId]);

      for (const [eid, st] of Object.entries(states)) {
        if (!eid.startsWith("media_player.") || eid === coordId) continue;
        if (!st || st.state === "unavailable") continue;
        if (st.attributes?.device_class === "tv") continue;
        const feat = Number(st.attributes?.supported_features ?? 0);
        if ((feat & MediaPlayerFeature.GROUPING) === 0) continue;

        const candPlatform = entities[eid]?.platform;
        if (coordPlatform && candPlatform) {
          if (candPlatform !== coordPlatform) continue;
        } else {
          if (isMassEntity(eid, st, entities[eid]) !== coordIsMass) continue;
        }
        addPeer(eid, null);
      }
    }
  }

  // Sort: coordinator first, then linked peers, then unlinked alphabetically
  peers.sort((a, b) => {
    if (a.isSelf) return -1;
    if (b.isSelf) return 1;
    if (a.isGrouped !== b.isGrouped) return a.isGrouped ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  return peers;
}

export function selectActiveRoom(
  hass: HomeAssistant | null | undefined,
  rooms: NormalizedRoomConfig[],
  config: PassableMediaPlayerCardConfig,
  currentEntityId?: string | null
): string {
  if (!rooms.length) return config.entity_id || config.entity || "";
  if (!hass?.states) return currentEntityId || config.entity_id || rooms[0].entity_id;

  const activeWhen = config.options?.player_is_active_when || "playing";
  const models = rooms.map((r) => resolvePlayerModel(hass, r));

  // 1. Always prefer actively playing players ahead of paused players
  if (currentEntityId) {
    const cur = models.find((m) => m.entityId === currentEntityId);
    if (cur && cur.isPlaying && !cur.isGroupChild) {
      return cur.entityId;
    }
  }

  const playingLeader = models.find((m) => m.isPlaying && !m.isGroupChild);
  if (playingLeader) return playingLeader.entityId;

  const anyPlaying = models.find((m) => m.isPlaying);
  if (anyPlaying) return anyPlaying.entityId;

  // 2. When paused counts as active, prefer current paused leader, then most recently updated
  if (activeWhen === "playing_or_paused") {
    if (currentEntityId) {
      const cur = models.find((m) => m.entityId === currentEntityId);
      if (cur && cur.isPaused && !cur.isGroupChild) {
        return cur.entityId;
      }
    }

    const updatedMs = (m: ResolvedPlayerModel): number =>
      Date.parse(m.stateObj?.last_updated || "") || 0;

    const pausedLeaders = models
      .filter((m) => m.isPaused && !m.isGroupChild)
      .sort((a, b) => updatedMs(b) - updatedMs(a));
    if (pausedLeaders.length > 0) return pausedLeaders[0].entityId;

    const anyPaused = models
      .filter((m) => m.isPaused)
      .sort((a, b) => updatedMs(b) - updatedMs(a));
    if (anyPaused.length > 0) return anyPaused[0].entityId;
  }

  if (currentEntityId && models.some((m) => m.entityId === currentEntityId)) {
    return currentEntityId;
  }

  const configuredDefault = config.entity_id || config.entity;
  if (configuredDefault && rooms.some((r) => r.entity_id === configuredDefault)) {
    return configuredDefault;
  }

  return rooms[0].entity_id;
}

function sortEntitiesByName(a: HassEntity, b: HassEntity): number {
  return String(a.attributes.friendly_name || a.entity_id).localeCompare(
    String(b.attributes.friendly_name || b.entity_id)
  );
}

function isExcludedRegistryEntry(entry?: HassEntityRegistryEntry): boolean {
  return entry?.hidden === true || entry?.entity_category === "diagnostic";
}

export function formatSpeakerSettingLabel(
  name: string,
  prefixes: Array<string | null | undefined>
): string {
  const uniquePrefixes = Array.from(
    new Set(
      prefixes
        .map((p) => p?.trim())
        .filter((p): p is string => Boolean(p && p.length > 0))
    )
  ).sort((a, b) => b.length - a.length);

  for (const prefix of uniquePrefixes) {
    const regex = new RegExp(
      `^${escapeRegExp(prefix)}(?:\\s*[-:_]\\s*|\\s+)`,
      "i"
    );
    const cleaned = name.replace(regex, "").trim();
    if (cleaned !== name.trim() && cleaned.length > 0) {
      return cleaned;
    }
  }
  return name.trim() || name;
}

export function getSpeakerSettingsEntities(
  hass: HomeAssistant | null | undefined,
  target: {
    entityId: string;
    maEntityId?: string | null;
    speakerGroupEntityId?: string | null;
  }
): SpeakerSettingsEntitiesResult {
  const empty: SpeakerSettingsEntitiesResult = {
    numbers: [],
    switches: [],
    selects: [],
    deviceNames: [],
  };
  if (!hass?.states || !target.entityId) return empty;

  const states = hass.states;
  const entities = hass.entities;
  const devices = hass.devices;

  const deviceIds = new Set<string>();
  let hasNonMaDevice = false;

  if (entities) {
    const candidateEntityIds = [
      target.entityId,
      target.speakerGroupEntityId,
      target.maEntityId,
    ].filter((id): id is string => Boolean(id));

    for (const id of candidateEntityIds) {
      const regEntry = entities[id];
      if (regEntry?.device_id) {
        deviceIds.add(regEntry.device_id);
        if (!isMassEntity(id, states[id], regEntry)) {
          hasNonMaDevice = true;
        }
      }
    }

    if (
      !hasNonMaDevice &&
      isMassEntity(target.entityId, states[target.entityId], entities[target.entityId])
    ) {
      const baseName = getBasePlayerSlug(target.entityId);
      if (baseName) {
        const pairedId = `media_player.${baseName}`;
        const pairedEntry = entities[pairedId];
        if (
          pairedId !== target.entityId &&
          pairedEntry?.device_id &&
          pairedEntry.platform !== "music_assistant"
        ) {
          deviceIds.add(pairedEntry.device_id);
          hasNonMaDevice = true;
        }
      }

      if (!hasNonMaDevice && devices) {
        const targetIdentifiers = new Set<string>();
        for (const devId of deviceIds) {
          const dev = devices[devId];
          if (dev?.identifiers) {
            for (const pair of dev.identifiers) {
              if (Array.isArray(pair) && typeof pair[1] === "string" && pair[1].length >= 6) {
                targetIdentifiers.add(pair[1]);
              }
            }
          }
        }
        const activeQueue = states[target.entityId]?.attributes?.active_queue;
        if (typeof activeQueue === "string" && activeQueue.length >= 6) {
          targetIdentifiers.add(activeQueue);
        }
        if (targetIdentifiers.size > 0) {
          for (const [eid, entry] of Object.entries(entities)) {
            if (
              eid.startsWith("media_player.") &&
              entry &&
              entry.platform !== "music_assistant" &&
              entry.device_id
            ) {
              const candidateDev = devices[entry.device_id];
              const matches = candidateDev?.identifiers?.some(
                (pair) =>
                  Array.isArray(pair) &&
                  typeof pair[1] === "string" &&
                  targetIdentifiers.has(pair[1])
              );
              if (matches) deviceIds.add(entry.device_id);
            }
          }
        }
      }
    }
  }

  const deviceNames: string[] = [];
  if (devices && deviceIds.size > 0) {
    for (const devId of deviceIds) {
      const dev = devices[devId];
      if (dev?.name_by_user) deviceNames.push(dev.name_by_user);
      if (dev?.name) deviceNames.push(dev.name);
    }
  }

  const numbers: HassEntity[] = [];
  const switches: HassEntity[] = [];
  const selects: HassEntity[] = [];

  // Strategy A: Device Registry Matching (primary)
  if (deviceIds.size > 0 && entities) {
    for (const entity of Object.values(states)) {
      if (!entity?.entity_id) continue;
      if (entity.state === "unavailable" || entity.state === "unknown") continue;

      const eid = entity.entity_id;
      const isNumber = eid.startsWith("number.");
      const isSwitch = eid.startsWith("switch.");
      const isSelect = eid.startsWith("select.");
      if (!isNumber && !isSwitch && !isSelect) continue;

      const regEntry = entities[eid];
      if (!regEntry?.device_id || !deviceIds.has(regEntry.device_id)) continue;
      if (isExcludedRegistryEntry(regEntry)) continue;

      if (isNumber) numbers.push(entity);
      else if (isSwitch) switches.push(entity);
      else selects.push(entity);
    }
    numbers.sort(sortEntitiesByName);
    switches.sort(sortEntitiesByName);
    selects.sort(sortEntitiesByName);
    return { numbers, switches, selects, deviceNames };
  }

  // Strategy B: Safe suffix allowlist fallback
  const baseName = getBasePlayerSlug(target.entityId);
  if (!baseName) return empty;

  const mediaPlayerDeviceIds = new Set<string>();
  if (entities) {
    for (const [eid, entry] of Object.entries(entities)) {
      if (eid.startsWith("media_player.") && entry?.device_id) {
        mediaPlayerDeviceIds.add(entry.device_id);
      }
    }
  }

  const speakerPattern = new RegExp(
    `^(number|switch|select)\\.${escapeRegExp(baseName)}_(.+)$`,
    "i"
  );

  for (const entity of Object.values(states)) {
    if (!entity?.entity_id) continue;
    if (entity.state === "unavailable" || entity.state === "unknown") continue;
    const match = speakerPattern.exec(entity.entity_id);
    if (!match) continue;
    const domain = match[1].toLowerCase();
    const suffix = match[2].toLowerCase();
    if (!KNOWN_SPEAKER_SETTING_SUFFIXES.has(suffix)) continue;

    if (entities) {
      const regEntry = entities[entity.entity_id];
      if (regEntry) {
        if (isExcludedRegistryEntry(regEntry)) continue;
        if (regEntry.device_id && !mediaPlayerDeviceIds.has(regEntry.device_id)) {
          continue;
        }
      }
    }
    if (domain === "number") numbers.push(entity);
    else if (domain === "switch") switches.push(entity);
    else if (domain === "select") selects.push(entity);
  }

  numbers.sort(sortEntitiesByName);
  switches.sort(sortEntitiesByName);
  selects.sort(sortEntitiesByName);
  return { numbers, switches, selects, deviceNames };
}

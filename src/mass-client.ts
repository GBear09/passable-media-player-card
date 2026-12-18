import {
  HaBrowseItem,
  HassEntity,
  HomeAssistant,
  MaEnqueueMode,
  MaFilterType,
  MassMediaItem,
  MassPlayerInfo,
  MassQueueInfo,
  MassRecommendationFolder,
  MassSimilarArtist,
  MassTrackItem,
  QueueItem,
} from "./types";
import { cleanSpeakerName, isMassEntity } from "./discovery";

const wsCache = new Map<string, { ts: number; data: unknown }>();
const wsInFlight = new Map<string, Promise<unknown>>();
let cachedConfigEntries: { ts: number; entries: Array<Record<string, unknown>> } | null = null;
let inFlightConfigEntries: Promise<Array<Record<string, unknown>>> | null = null;
const bulkPlayGeneration = new Map<string, number>();

export const BULK_ENQUEUE_BATCH_SIZE = 5;

const VALID_PLAY_MEDIA_TYPES = new Set([
  "artist",
  "album",
  "audiobook",
  "folder",
  "playlist",
  "podcast",
  "track",
  "radio",
]);

function stableKey(msg: Record<string, unknown>): string {
  return JSON.stringify(msg);
}

export async function callWsCached<T>(
  hass: HomeAssistant,
  msg: Record<string, unknown>,
  staleTime = 30000,
  forceRefresh = false
): Promise<T> {
  if (!hass.callWS) throw new Error("Home Assistant WebSocket unavailable");
  const key = stableKey(msg);
  const now = Date.now();
  if (!forceRefresh) {
    const cached = wsCache.get(key);
    if (cached && now - cached.ts < staleTime) {
      return cached.data as T;
    }
    const existing = wsInFlight.get(key);
    if (existing) return existing as Promise<T>;
  }
  const promise = hass
    .callWS<T>(msg)
    .then((data) => {
      wsCache.set(key, { ts: Date.now(), data });
      return data;
    })
    .finally(() => {
      wsInFlight.delete(key);
    });
  wsInFlight.set(key, promise);
  return promise;
}

export function invalidateWsCache(predicate?: (key: string) => boolean): void {
  if (!predicate) {
    wsCache.clear();
    return;
  }
  for (const k of wsCache.keys()) {
    if (predicate(k)) wsCache.delete(k);
  }
}

export function hasMassQueueDomain(hass: HomeAssistant | null | undefined): boolean {
  return Boolean(hass?.services?.["mass_queue"]);
}

export function hasMassQueueService(
  hass: HomeAssistant | null | undefined,
  serviceName: string
): boolean {
  return Boolean(hass?.services?.["mass_queue"]?.[serviceName]);
}

function readImageEntry(entry: unknown): string | null {
  if (typeof entry === "string" && entry.trim().length > 0) return entry;
  if (entry && typeof entry === "object" && "path" in entry) {
    const p = (entry as { path?: unknown }).path;
    if (typeof p === "string" && p.trim().length > 0) return p;
  }
  return null;
}

export function extractMaImage(item: Record<string, unknown>): string | null {
  const encoded = readImageEntry(item["local_image_encoded"]);
  if (encoded) return encoded;
  const mediaImage = readImageEntry(item["media_image"]);
  if (mediaImage) return mediaImage;
  const directImage = readImageEntry(item["image"]);
  if (directImage) return directImage;

  const metadata = item["metadata"] as { images?: Array<Record<string, unknown>> } | undefined;
  const images = metadata?.images;
  if (Array.isArray(images) && images.length > 0) {
    const remoteThumb = images.find(
      (img) => img?.["type"] === "thumb" && img?.["remotely_accessible"] === true && readImageEntry(img)
    );
    if (remoteThumb) return readImageEntry(remoteThumb);
    const anyThumb = images.find((img) => img?.["type"] === "thumb" && readImageEntry(img));
    if (anyThumb) return readImageEntry(anyThumb);
    for (const img of images) {
      const c = readImageEntry(img);
      if (c) return c;
    }
  }
  return null;
}

export async function downloadAndEncodeMassImage(
  hass: HomeAssistant,
  url: string
): Promise<string | null> {
  if (!url || !hasMassQueueDomain(hass)) return null;
  try {
    const res = await callWsCached<string | null>(
      hass,
      { type: "mass_queue/download_and_encode_image", url },
      300000
    );
    return typeof res === "string" && res.length > 0 ? res : null;
  } catch {
    return null;
  }
}

export async function getMassPlayerInfo(
  hass: HomeAssistant,
  maEntityId: string
): Promise<MassPlayerInfo | null> {
  if (!maEntityId || !hasMassQueueDomain(hass)) return null;
  try {
    const res = await callWsCached<MassPlayerInfo>(
      hass,
      { type: "mass_queue/get_info", entity_id: maEntityId },
      300000
    );
    return res ?? null;
  } catch {
    return null;
  }
}

async function fetchConfigEntriesSafe(
  hass: HomeAssistant
): Promise<Array<Record<string, unknown>>> {
  const now = Date.now();
  if (cachedConfigEntries && now - cachedConfigEntries.ts < 300000) {
    return cachedConfigEntries.entries;
  }
  if (inFlightConfigEntries) return inFlightConfigEntries;
  if (!hass.callApi) return [];
  inFlightConfigEntries = hass
    .callApi<Array<Record<string, unknown>>>("GET", "config/config_entries/entry")
    .then((entries) => {
      const normalized = Array.isArray(entries) ? entries : [];
      cachedConfigEntries = { ts: Date.now(), entries: normalized };
      return normalized;
    })
    .catch(() => [])
    .finally(() => {
      inFlightConfigEntries = null;
    });
  return inFlightConfigEntries;
}

export async function getConfigEntryId(
  hass: HomeAssistant,
  domain: "music_assistant" | "mass_queue",
  maEntityId?: string | null
): Promise<string | null> {
  if (maEntityId && hasMassQueueDomain(hass)) {
    const info = await getMassPlayerInfo(hass, maEntityId);
    const entryId = info?.entries?.[domain];
    if (entryId) return entryId;
  }
  const entries = await fetchConfigEntriesSafe(hass);
  const matches = entries.filter((e) => e?.["domain"] === domain);
  const loaded = matches.find((e) => e?.["state"] === "loaded") ?? matches[0];
  const entryId = loaded?.["entry_id"];
  return typeof entryId === "string" && entryId.length > 0 ? entryId : null;
}

export async function getMassQueueInfo(
  hass: HomeAssistant,
  maEntityId: string,
  forceRefresh = false
): Promise<MassQueueInfo | null> {
  if (!maEntityId || !hasMassQueueDomain(hass)) return null;
  try {
    const res = await callWsCached<MassQueueInfo>(
      hass,
      { type: "mass_queue/get_queue_info", entity_id: maEntityId },
      10000,
      forceRefresh
    );
    return res ?? null;
  } catch {
    return null;
  }
}

export async function setMassAutoplay(
  hass: HomeAssistant,
  maEntityId: string,
  enabled: boolean
): Promise<void> {
  if (!hasMassQueueService(hass, "set_autoplay")) {
    throw new Error("mass_queue.set_autoplay is not available");
  }
  try {
    await hass.callService("mass_queue", "set_autoplay", {
      entity: maEntityId,
      enabled,
    });
  } catch (primaryErr) {
    if (!hasMassQueueService(hass, "send_command")) throw primaryErr;
    const entryId = await getConfigEntryId(hass, "mass_queue", maEntityId);
    const info = await getMassPlayerInfo(hass, maEntityId);
    const queueId =
      info?.queue_id || hass.states?.[maEntityId]?.attributes?.active_queue;
    if (!entryId || !queueId) throw primaryErr;
    await hass.callService("mass_queue", "send_command", {
      config_entry_id: entryId,
      command: "player_queues/autoplay",
      data: { queue_id: queueId, autoplay_enabled: enabled },
    });
  }
}

export async function setMassCrossfade(
  hass: HomeAssistant,
  maEntityId: string,
  enabled: boolean
): Promise<void> {
  if (!hasMassQueueService(hass, "set_crossfade")) {
    throw new Error("mass_queue.set_crossfade is not available");
  }
  await hass.callService("mass_queue", "set_crossfade", {
    entity: maEntityId,
    enabled,
  });
}

function normalizeTrackItem(raw: Record<string, unknown>): MassTrackItem {
  const title =
    typeof raw["media_title"] === "string"
      ? raw["media_title"]
      : typeof raw["name"] === "string"
        ? raw["name"]
        : "Unknown Track";
  const uri =
    typeof raw["media_content_id"] === "string"
      ? raw["media_content_id"]
      : typeof raw["uri"] === "string"
        ? raw["uri"]
        : "";
  let artist = typeof raw["media_artist"] === "string" ? raw["media_artist"] : undefined;
  if (!artist && Array.isArray(raw["artists"])) {
    artist = (raw["artists"] as Array<Record<string, unknown>>)
      .map((a) => (typeof a?.["name"] === "string" ? a["name"] : ""))
      .filter(Boolean)
      .join(", ");
  }
  let album = typeof raw["media_album_name"] === "string" ? raw["media_album_name"] : undefined;
  if (!album && raw["album"] && typeof raw["album"] === "object") {
    const n = (raw["album"] as Record<string, unknown>)["name"];
    if (typeof n === "string") album = n;
  }
  return {
    media_title: title,
    media_content_id: uri,
    duration: typeof raw["duration"] === "number" ? raw["duration"] : undefined,
    media_image: extractMaImage(raw) ?? undefined,
    local_image_encoded:
      typeof raw["local_image_encoded"] === "string"
        ? raw["local_image_encoded"]
        : undefined,
    favorite: typeof raw["favorite"] === "boolean" ? raw["favorite"] : undefined,
    media_album_name: album,
    media_artist: artist,
  };
}

export async function fetchMassQueueItems(
  hass: HomeAssistant,
  maEntityId: string,
  activeTitle?: string,
  activeArtist?: string,
  forceRefresh = false
): Promise<QueueItem[]> {
  if (!maEntityId || !hasMassQueueService(hass, "get_queue_items")) return [];
  const res = await callWsCached<{
    response?: Record<string, Array<Record<string, unknown>>>;
  }>(
    hass,
    {
      type: "call_service",
      domain: "mass_queue",
      service: "get_queue_items",
      service_data: { entity: maEntityId },
      return_response: true,
    },
    20000,
    forceRefresh
  );

  const rawItems = res?.response?.[maEntityId] ?? [];
  if (!Array.isArray(rawItems) || rawItems.length === 0) return [];

  const maMediaContentId = hass.states?.[maEntityId]?.attributes?.media_content_id;
  let playingIndex = -1;
  if (maMediaContentId) {
    playingIndex = rawItems.findIndex(
      (i) => i["media_content_id"] === maMediaContentId
    );
  }
  if (playingIndex < 0 && activeTitle) {
    if (activeArtist) {
      playingIndex = rawItems.findIndex(
        (i) =>
          i["media_title"] === activeTitle && i["media_artist"] === activeArtist
      );
    }
    if (playingIndex < 0) {
      playingIndex = rawItems.findIndex((i) => i["media_title"] === activeTitle);
    }
  }

  const visible = playingIndex >= 0 ? rawItems.slice(playingIndex) : rawItems;
  const hasPlaying = playingIndex >= 0;

  return visible.map((raw, index, arr) => {
    const isPlaying = hasPlaying && index === 0;
    const canMoveUp = hasPlaying ? index > 1 : index > 0;
    return {
      id: String(raw["queue_item_id"] || `${index}`),
      title: String(raw["media_title"] || "Unknown Track"),
      artist: typeof raw["media_artist"] === "string" ? raw["media_artist"] : undefined,
      album: typeof raw["media_album_name"] === "string" ? raw["media_album_name"] : undefined,
      artworkUrl: extractMaImage(raw) ?? undefined,
      uri: typeof raw["media_content_id"] === "string" ? raw["media_content_id"] : undefined,
      duration: typeof raw["duration"] === "number" ? raw["duration"] : undefined,
      favorite: typeof raw["favorite"] === "boolean" ? raw["favorite"] : undefined,
      isPlaying,
      isFirst: index === 0,
      isLast: index === arr.length - 1,
      canMoveUp,
      playlistIndex: index,
    };
  });
}

export async function playMassQueueItem(
  hass: HomeAssistant,
  maEntityId: string,
  queueItemId: string
): Promise<void> {
  await hass.callService("mass_queue", "play_queue_item", {
    entity: maEntityId,
    queue_item_id: queueItemId,
  });
}

export async function removeMassQueueItem(
  hass: HomeAssistant,
  maEntityId: string,
  queueItemId: string
): Promise<void> {
  await hass.callService("mass_queue", "remove_queue_item", {
    entity: maEntityId,
    queue_item_id: queueItemId,
  });
}

export async function moveMassQueueItemNext(
  hass: HomeAssistant,
  maEntityId: string,
  queueItemId: string
): Promise<void> {
  await hass.callService("mass_queue", "move_queue_item_next", {
    entity: maEntityId,
    queue_item_id: queueItemId,
  });
}

export async function moveMassQueueItemUp(
  hass: HomeAssistant,
  maEntityId: string,
  queueItemId: string
): Promise<void> {
  await hass.callService("mass_queue", "move_queue_item_up", {
    entity: maEntityId,
    queue_item_id: queueItemId,
  });
}

export async function moveMassQueueItemDown(
  hass: HomeAssistant,
  maEntityId: string,
  queueItemId: string
): Promise<void> {
  await hass.callService("mass_queue", "move_queue_item_down", {
    entity: maEntityId,
    queue_item_id: queueItemId,
  });
}

export async function clearMassQueueFromHere(
  hass: HomeAssistant,
  maEntityId: string
): Promise<void> {
  await hass.callService("mass_queue", "clear_queue_from_here", {
    entity: maEntityId,
  });
}

export async function clearMassPlaylist(
  hass: HomeAssistant,
  maEntityId: string
): Promise<void> {
  await hass.callService("media_player", "clear_playlist", {
    entity_id: maEntityId,
  });
}

export async function unfavoriteCurrentMassItem(
  hass: HomeAssistant,
  maEntityId: string
): Promise<void> {
  await hass.callService("mass_queue", "unfavorite_current_item", {
    entity: maEntityId,
  });
}

function normalizeMaCatalogItem(raw: Record<string, unknown>, defaultType: string): MassMediaItem {
  let artist = typeof raw["media_artist"] === "string" ? raw["media_artist"] : undefined;
  if (!artist && Array.isArray(raw["artists"])) {
    artist = (raw["artists"] as Array<Record<string, unknown>>)
      .map((a) => (typeof a?.["name"] === "string" ? a["name"] : ""))
      .filter(Boolean)
      .join(", ");
  }
  return {
    item_id: typeof raw["item_id"] === "string" ? raw["item_id"] : undefined,
    name: String(raw["name"] || raw["media_title"] || "Unknown"),
    uri: String(raw["uri"] || raw["media_content_id"] || ""),
    media_type: String(raw["media_type"] || defaultType),
    image: extractMaImage(raw),
    artist,
    duration: typeof raw["duration"] === "number" ? raw["duration"] : undefined,
    favorite: typeof raw["favorite"] === "boolean" ? raw["favorite"] : undefined,
  };
}

export async function searchMass(
  hass: HomeAssistant,
  maEntityId: string,
  query: string,
  filter: MaFilterType
): Promise<MassMediaItem[]> {
  if (!query.trim()) return [];
  const configEntry = await getConfigEntryId(hass, "music_assistant", maEntityId);
  if (!configEntry) return [];
  const res = await callWsCached<{ response?: Record<string, Array<Record<string, unknown>>> }>(
    hass,
    {
      type: "call_service",
      domain: "music_assistant",
      service: "search",
      service_data: {
        name: query.trim(),
        config_entry_id: configEntry,
        ...(filter === "all" ? {} : { media_type: filter }),
        limit: filter === "all" ? 8 : 40,
      },
      return_response: true,
    },
    120000
  );
  const payload = res?.response || {};
  const map: Array<[string, string]> = [
    ["tracks", "track"],
    ["playlists", "playlist"],
    ["albums", "album"],
    ["artists", "artist"],
    ["radio", "radio"],
  ];
  const out: MassMediaItem[] = [];
  for (const [key, mediaType] of map) {
    if (filter !== "all" && filter !== mediaType) continue;
    const arr = payload[key];
    if (Array.isArray(arr)) {
      for (const raw of arr) {
        const item = normalizeMaCatalogItem(raw, mediaType);
        if (item.uri) out.push(item);
      }
    }
  }
  return out;
}

export async function fetchMassFavorites(
  hass: HomeAssistant,
  maEntityId: string,
  filter: MaFilterType
): Promise<MassMediaItem[]> {
  const configEntry = await getConfigEntryId(hass, "music_assistant", maEntityId);
  if (!configEntry) return [];
  const types: string[] =
    filter === "all" ? ["playlist", "track", "album", "artist", "radio"] : [filter];
  const out: MassMediaItem[] = [];
  const tasks = types.map(async (mediaType) => {
    try {
      const res = await callWsCached<{ response?: { items?: Array<Record<string, unknown>> } }>(
        hass,
        {
          type: "call_service",
          domain: "music_assistant",
          service: "get_library",
          service_data: {
            config_entry_id: configEntry,
            media_type: mediaType,
            favorite: true,
            limit: filter === "all" ? 8 : 24,
          },
          return_response: true,
        },
        120000
      );
      const items = res?.response?.items ?? [];
      for (const raw of items) {
        const item = normalizeMaCatalogItem(raw, mediaType);
        if (item.uri) out.push(item);
      }
    } catch {
      // Ignore individual category failure
    }
  });
  await Promise.allSettled(tasks);
  return out;
}

export async function fetchMassRecommendations(
  hass: HomeAssistant,
  maEntityId: string
): Promise<MassRecommendationFolder[]> {
  if (!maEntityId || !hasMassQueueService(hass, "get_recommendations")) return [];
  const res = await callWsCached<{
    response?: MassRecommendationFolder[] | { response?: MassRecommendationFolder[] };
  }>(
    hass,
    {
      type: "call_service",
      domain: "mass_queue",
      service: "get_recommendations",
      service_data: { entity: maEntityId },
      return_response: true,
    },
    120000
  );
  const payload = res?.response;
  const folders = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.response)
      ? payload.response
      : [];
  return folders
    .filter((f) => Array.isArray(f?.items) && f.items.length > 0)
    .map((f) => ({
      name: f.name,
      item_id: f.item_id,
      uri: f.uri,
      items: f.items.map((it) =>
        normalizeMaCatalogItem(it as unknown as Record<string, unknown>, it.media_type || "playlist")
      ),
    }));
}

export async function playMassMedia(
  hass: HomeAssistant,
  maEntityId: string,
  mediaId: string | string[],
  mediaType?: string,
  enqueue: MaEnqueueMode = "play",
  radioMode?: boolean
): Promise<void> {
  const validType = mediaType && VALID_PLAY_MEDIA_TYPES.has(mediaType) ? mediaType : undefined;
  await hass.callService(
    "music_assistant",
    "play_media",
    {
      media_id: mediaId,
      ...(validType ? { media_type: validType } : {}),
      enqueue,
      ...(radioMode !== undefined ? { radio_mode: radioMode } : {}),
    },
    { entity_id: maEntityId }
  );
}

export async function startRadioMix(
  hass: HomeAssistant,
  targetEntityId: string,
  maEntityId: string | null | undefined,
  mediaId: string,
  mediaType: "track" | "artist" | "album",
  enqueue: MaEnqueueMode = "replace_next"
): Promise<void> {
  const entityId = maEntityId || targetEntityId;
  await hass.callService(
    "music_assistant",
    "play_media",
    {
      media_id: mediaId,
      media_type: mediaType,
      radio_mode: true,
      enqueue,
    },
    { entity_id: entityId }
  );
}

export async function getSimilarTracks(
  hass: HomeAssistant,
  maEntityId: string,
  trackUri: string
): Promise<MassTrackItem[]> {
  if (!trackUri || !hasMassQueueService(hass, "get_similar_tracks")) return [];
  const configEntryId = await getConfigEntryId(hass, "mass_queue", maEntityId);
  if (!configEntryId) throw new Error("Could not resolve mass_queue config entry");
  const res = await callWsCached<{ response?: { tracks?: Array<Record<string, unknown>> } }>(
    hass,
    {
      type: "call_service",
      domain: "mass_queue",
      service: "get_similar_tracks",
      service_data: { config_entry_id: configEntryId, uri: trackUri },
      return_response: true,
    },
    60000
  );
  const tracks = res?.response?.tracks;
  return Array.isArray(tracks) ? tracks.map(normalizeTrackItem) : [];
}

export async function getSimilarArtists(
  hass: HomeAssistant,
  maEntityId: string,
  artistUri: string
): Promise<MassSimilarArtist[]> {
  if (!artistUri || !hasMassQueueService(hass, "get_similar_artists")) return [];
  const configEntryId = await getConfigEntryId(hass, "mass_queue", maEntityId);
  if (!configEntryId) throw new Error("Could not resolve mass_queue config entry");
  const res = await callWsCached<{ response?: { artists?: Array<Record<string, unknown>> } }>(
    hass,
    {
      type: "call_service",
      domain: "mass_queue",
      service: "get_similar_artists",
      service_data: { config_entry_id: configEntryId, uri: artistUri },
      return_response: true,
    },
    60000
  );
  const artists = res?.response?.artists;
  if (!Array.isArray(artists)) return [];
  return artists
    .map((raw) => ({
      uri: typeof raw?.["uri"] === "string" ? raw["uri"] : "",
      name: typeof raw?.["name"] === "string" ? raw["name"] : "Unknown Artist",
      image: extractMaImage(raw),
      favorite: typeof raw?.["favorite"] === "boolean" ? raw["favorite"] : undefined,
    }))
    .filter((a) => Boolean(a.uri));
}

export async function getCollectionTracks(
  hass: HomeAssistant,
  maEntityId: string,
  mediaType: "album" | "artist" | "playlist",
  uri: string
): Promise<MassTrackItem[]> {
  const serviceMap = {
    album: "get_album_tracks",
    artist: "get_artist_tracks",
    playlist: "get_playlist_tracks",
  } as const;
  const service = serviceMap[mediaType];
  if (!uri || !hasMassQueueService(hass, service)) return [];
  const configEntryId = await getConfigEntryId(hass, "mass_queue", maEntityId);
  if (!configEntryId) return [];
  const res = await callWsCached<{ response?: { tracks?: Array<Record<string, unknown>> } }>(
    hass,
    {
      type: "call_service",
      domain: "mass_queue",
      service,
      service_data: { config_entry_id: configEntryId, uri },
      return_response: true,
    },
    60000
  );
  const tracks = res?.response?.tracks;
  return Array.isArray(tracks) ? tracks.map(normalizeTrackItem) : [];
}

function normText(v?: string | null): string {
  return (v || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function extractPrimaryArtist(v?: string | null): string {
  const n = normText(v);
  if (!n) return "";
  return n.split(/\s*(?:,|&|;|feat\.?|ft\.?)\s*/i).find(Boolean) || "";
}

export function filterOutSeedTrack(
  tracks: MassTrackItem[],
  seed: { trackUri?: string | null; title?: string | null; artist?: string | null }
): MassTrackItem[] {
  const seedUri = (seed.trackUri || "").trim().toLowerCase();
  const seedTitle = normText(seed.title);
  const seedArtist = normText(seed.artist);
  const seedPrimary = extractPrimaryArtist(seed.artist);

  return tracks.filter((t) => {
    const uri = t.media_content_id?.trim().toLowerCase();
    if (seedUri && uri === seedUri) return false;
    if (seedTitle && seedArtist && normText(t.media_title) === seedTitle) {
      const a = normText(t.media_artist);
      const pa = extractPrimaryArtist(t.media_artist);
      if (a === seedArtist || (seedPrimary && pa === seedPrimary)) return false;
    }
    return true;
  });
}

export async function resolveCurrentTrackUri(
  hass: HomeAssistant,
  maEntityId: string,
  title?: string,
  artist?: string,
  isMaSynced?: boolean
): Promise<string | null> {
  const maMediaId = hass.states?.[maEntityId]?.attributes?.media_content_id;
  if (maMediaId && isMaSynced) return maMediaId;
  if (!title) return null;
  const entryId = await getConfigEntryId(hass, "music_assistant", maEntityId);
  if (!entryId) return null;
  try {
    const res = await callWsCached<{
      response?: { tracks?: Array<{ uri?: string; artists?: Array<{ name?: string }> }> };
    }>(
      hass,
      {
        type: "call_service",
        domain: "music_assistant",
        service: "search",
        service_data: {
          name: title,
          config_entry_id: entryId,
          media_type: "track",
          limit: 5,
        },
        return_response: true,
      },
      60000
    );
    const tracks = res?.response?.tracks ?? [];
    if (tracks.length === 0) return null;
    const al = (artist || "").toLowerCase();
    const match = al
      ? tracks.find((t) =>
          t.artists?.some((a) => a.name && al.includes(a.name.toLowerCase()))
        )
      : undefined;
    return match?.uri ?? tracks[0]?.uri ?? null;
  } catch {
    return null;
  }
}

export async function resolveArtistUri(
  hass: HomeAssistant,
  maEntityId: string,
  artistName?: string
): Promise<string | null> {
  if (!artistName) return null;
  const primaryArtist = artistName.split(",")[0]?.trim() || artistName.trim();
  if (!primaryArtist) return null;
  const entryId = await getConfigEntryId(hass, "music_assistant", maEntityId);
  if (!entryId) return null;
  try {
    const res = await callWsCached<{
      response?: { artists?: Array<{ uri?: string; name?: string }> };
    }>(
      hass,
      {
        type: "call_service",
        domain: "music_assistant",
        service: "search",
        service_data: {
          name: primaryArtist,
          config_entry_id: entryId,
          media_type: "artist",
          limit: 5,
        },
        return_response: true,
      },
      60000
    );
    const artists = res?.response?.artists ?? [];
    if (artists.length === 0) return null;
    const exact = artists.find(
      (a) => a.name?.toLowerCase() === primaryArtist.toLowerCase()
    );
    return exact?.uri ?? artists[0]?.uri ?? null;
  } catch {
    return null;
  }
}

export async function playMassTracksProgressive(
  hass: HomeAssistant,
  maEntityId: string,
  uris: string[],
  mode: "play" | "add",
  onProgress?: (queuedCount: number, totalCount: number) => void
): Promise<{ queued: number; total: number }> {
  const unique = Array.from(new Set(uris.map((u) => u.trim()).filter(Boolean)));
  if (unique.length === 0) return { queued: 0, total: 0 };

  const gen = (bulkPlayGeneration.get(maEntityId) ?? 0) + 1;
  bulkPlayGeneration.set(maEntityId, gen);
  const cancelled = () => bulkPlayGeneration.get(maEntityId) !== gen;

  const firstBatch = mode === "play" ? [unique[0]] : unique.slice(0, BULK_ENQUEUE_BATCH_SIZE);
  const rest = mode === "play" ? unique.slice(1) : unique.slice(BULK_ENQUEUE_BATCH_SIZE);

  await playMassMedia(
    hass,
    maEntityId,
    firstBatch.length === 1 ? firstBatch[0] : firstBatch,
    "track",
    mode === "play" ? "replace" : "add"
  );

  let queued = firstBatch.length;
  onProgress?.(queued, unique.length);

  for (let i = 0; i < rest.length; i += BULK_ENQUEUE_BATCH_SIZE) {
    if (cancelled()) break;
    const chunk = rest.slice(i, i + BULK_ENQUEUE_BATCH_SIZE);
    try {
      await playMassMedia(
        hass,
        maEntityId,
        chunk.length === 1 ? chunk[0] : chunk,
        "track",
        "add"
      );
      queued += chunk.length;
    } catch {
      // continue remaining chunks
    }
    if (!cancelled()) onProgress?.(queued, unique.length);
  }
  return { queued, total: unique.length };
}

export async function transferMaQueue(
  hass: HomeAssistant,
  originEntityId: string,
  targetEntityId: string
): Promise<void> {
  await hass.callService(
    "music_assistant",
    "transfer_queue",
    { source_player: originEntityId },
    { entity_id: targetEntityId }
  );
}

export function getMassTransferTargets(
  hass: HomeAssistant,
  originMaEntityId: string
): Array<{ entityId: string; name: string }> {
  const out: Array<{ entityId: string; name: string }> = [];
  for (const [eid, st] of Object.entries(hass.states || {})) {
    if (!eid.startsWith("media_player.") || eid === originMaEntityId) continue;
    if (!st || st.state === "unavailable") continue;
    if (!isMassEntity(eid, st, hass.entities?.[eid])) continue;
    out.push({
      entityId: eid,
      name: cleanSpeakerName(String(st.attributes?.friendly_name || eid)),
    });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export async function browseHaMedia(
  hass: HomeAssistant,
  entityId: string,
  mediaContentType?: string,
  mediaContentId?: string
): Promise<HaBrowseItem | null> {
  if (!hass.callWS || !entityId) return null;
  const msg: Record<string, unknown> = {
    type: "media_player/browse_media",
    entity_id: entityId,
  };
  if (mediaContentType) msg.media_content_type = mediaContentType;
  if (mediaContentId) msg.media_content_id = mediaContentId;
  return hass.callWS<HaBrowseItem>(msg);
}

export async function toggleSpeakerGroupMember(
  hass: HomeAssistant,
  coordinatorId: string,
  memberId: string,
  currentlyGrouped: boolean,
  retries = 0
): Promise<void> {
  try {
    if (currentlyGrouped) {
      await hass.callService("media_player", "unjoin", {
        entity_id: memberId,
      });
      return;
    }
    const peer = hass.states?.[memberId] as HassEntity | undefined;
    if (peer?.state === "off") {
      await hass.callService("media_player", "turn_on", {
        entity_id: memberId,
      });
    }
    const coord = hass.states?.[coordinatorId];
    const existing = Array.isArray(coord?.attributes?.group_members)
      ? (coord!.attributes.group_members as string[]).filter((id) => id !== coordinatorId)
      : [];
    const members = Array.from(new Set([memberId, ...existing]));
    await hass.callService("media_player", "join", {
      entity_id: coordinatorId,
      group_members: members,
    });
  } catch (err) {
    if (retries < 1) {
      await new Promise((r) => setTimeout(r, 900));
      return toggleSpeakerGroupMember(hass, coordinatorId, memberId, currentlyGrouped, retries + 1);
    }
    throw err;
  }
}

export async function joinAllSpeakers(
  hass: HomeAssistant,
  coordinatorId: string,
  peerIds: string[]
): Promise<void> {
  const others = peerIds.filter((id) => id !== coordinatorId);
  if (others.length === 0) return;
  for (const id of others) {
    if (hass.states?.[id]?.state === "off") {
      await hass.callService("media_player", "turn_on", { entity_id: id });
    }
  }
  await hass.callService("media_player", "join", {
    entity_id: coordinatorId,
    group_members: others,
  });
}

export async function unjoinAllPeers(
  hass: HomeAssistant,
  coordinatorId: string,
  peerIds: string[]
): Promise<void> {
  const others = peerIds.filter((id) => id !== coordinatorId);
  if (others.length === 0) return;
  await Promise.allSettled(
    others.map((id) => hass.callService("media_player", "unjoin", { entity_id: id }))
  );
}

export function setSpeakerVolume(
  hass: HomeAssistant,
  mainEntityId: string,
  newVolumePct: number,
  syncGroup = false
): void {
  const clamped = Math.max(0, Math.min(1, newVolumePct / 100));
  const mainEntity = hass.states?.[mainEntityId];
  if (!mainEntity) return;

  void hass.callService("media_player", "volume_set", {
    entity_id: mainEntityId,
    volume_level: clamped,
  });

  if (!syncGroup) return;
  const members = Array.isArray(mainEntity.attributes?.group_members)
    ? (mainEntity.attributes.group_members as string[])
    : [];
  if (members.length <= 1) return;

  const oldVol = Number(mainEntity.attributes?.volume_level ?? 0);
  const delta = clamped - oldVol;
  const ratio = oldVol > 0 ? clamped / oldVol : null;

  for (const peerId of members) {
    if (peerId === mainEntityId) continue;
    const peer = hass.states?.[peerId];
    if (!peer) continue;
    const pv = Number(peer.attributes?.volume_level ?? 0);
    const next = ratio !== null ? pv * ratio : pv + delta;
    const bounded = Math.max(0, Math.min(1, Number(next.toFixed(3))));
    void hass.callService("media_player", "volume_set", {
      entity_id: peerId,
      volume_level: bounded,
    });
  }
}

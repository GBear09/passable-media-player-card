import { ArtworkPalette } from "./types";

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

const paletteCache = new Map<string, ArtworkPalette | null>();
const MAX_CACHE = 40;

function cacheSet(key: string, val: ArtworkPalette | null): void {
  if (paletteCache.size >= MAX_CACHE) {
    const first = paletteCache.keys().next().value;
    if (first !== undefined) paletteCache.delete(first);
  }
  paletteCache.set(key, val);
}

export function extractArtworkPalette(
  url: string,
  darkMode: boolean,
  onReady: (palette: ArtworkPalette | null) => void
): void {
  if (!url) {
    onReady(null);
    return;
  }
  const cacheKey = `${darkMode ? "d" : "l"}:${url}`;
  if (paletteCache.has(cacheKey)) {
    onReady(paletteCache.get(cacheKey) ?? null);
    return;
  }

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 24;
      canvas.height = 24;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        cacheSet(cacheKey, null);
        onReady(null);
        return;
      }
      ctx.drawImage(img, 0, 0, 24, 24);
      const data = ctx.getImageData(0, 0, 24, 24).data;

      const buckets = new Map<number, { score: number; hSum: number; sSum: number; count: number }>();
      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a < 180) continue;
        const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
        if (l < 12 || l > 92) continue;
        const key = Math.floor(h / 15) * 15;
        const cur = buckets.get(key) || { score: 0, hSum: 0, sSum: 0, count: 0 };
        cur.score += 1 + s / 40;
        cur.hSum += h;
        cur.sSum += s;
        cur.count += 1;
        buckets.set(key, cur);
      }

      if (buckets.size === 0) {
        cacheSet(cacheKey, null);
        onReady(null);
        return;
      }

      let best: { score: number; hSum: number; sSum: number; count: number } | null = null;
      buckets.forEach((b) => {
        if (!best || b.score > best.score) best = b;
      });
      if (!best) {
        cacheSet(cacheKey, null);
        onReady(null);
        return;
      }

      const avgH = Math.round((best as { hSum: number; count: number }).hSum / (best as { hSum: number; count: number }).count);
      const avgS = Math.round((best as { sSum: number; count: number }).sSum / (best as { sSum: number; count: number }).count);

      let palette: ArtworkPalette;
      if (darkMode) {
        const bgS = Math.max(14, Math.min(32, avgS));
        const accS = Math.max(38, Math.min(68, avgS));
        palette = {
          url,
          dark: true,
          bg: `hsl(${avgH}, ${bgS}%, 11%)`,
          surface: `hsl(${avgH}, ${Math.max(12, bgS - 4)}%, 15%)`,
          surfaceHigh: `hsl(${avgH}, ${Math.max(12, bgS - 2)}%, 19%)`,
          surfaceHighest: `hsl(${avgH}, ${bgS}%, 24%)`,
          accent: `hsl(${avgH}, ${accS}%, 76%)`,
          onBg: `hsl(${avgH}, 20%, 92%)`,
          onMuted: `hsl(${avgH}, 14%, 72%)`,
          trackBg: `hsl(${avgH}, ${Math.max(16, Math.min(32, avgS))}%, 24%)`,
          outline: `hsla(${avgH}, ${bgS}%, 72%, 0.2)`,
          primaryContainer: `hsla(${avgH}, ${accS}%, 60%, 0.24)`,
          onPrimaryContainer: `hsl(${avgH}, ${Math.min(80, accS + 10)}%, 88%)`,
        };
      } else {
        const bgS = Math.max(18, Math.min(35, avgS));
        const accS = Math.max(45, Math.min(68, avgS));
        palette = {
          url,
          dark: false,
          bg: `hsl(${avgH}, ${bgS}%, 94%)`,
          surface: `hsl(${avgH}, ${Math.max(14, bgS - 4)}%, 90%)`,
          surfaceHigh: `hsl(${avgH}, ${bgS}%, 86%)`,
          surfaceHighest: `hsl(${avgH}, ${bgS}%, 82%)`,
          accent: `hsl(${avgH}, ${accS}%, 36%)`,
          onBg: `hsl(${avgH}, 25%, 14%)`,
          onMuted: `hsl(${avgH}, 18%, 34%)`,
          trackBg: `hsl(${avgH}, ${bgS}%, 82%)`,
          outline: `hsla(${avgH}, ${bgS}%, 28%, 0.18)`,
          primaryContainer: `hsla(${avgH}, ${accS}%, 42%, 0.18)`,
          onPrimaryContainer: `hsl(${avgH}, ${accS}%, 22%)`,
        };
      }

      cacheSet(cacheKey, palette);
      onReady(palette);
    } catch {
      cacheSet(cacheKey, null);
      onReady(null);
    }
  };
  img.onerror = () => {
    cacheSet(cacheKey, null);
    onReady(null);
  };
  img.src = url;
}

export function paletteToInlineStyle(palette: ArtworkPalette | null): string {
  if (!palette) return "";
  return [
    `--mp-bg: ${palette.bg}`,
    `--mp-surface: ${palette.surface}`,
    `--mp-surface-high: ${palette.surfaceHigh}`,
    `--mp-surface-highest: ${palette.surfaceHighest}`,
    `--mp-accent: ${palette.accent}`,
    `--mp-on-bg: ${palette.onBg}`,
    `--mp-on-muted: ${palette.onMuted}`,
    `--mp-track-bg: ${palette.trackBg}`,
    `--mp-outline: ${palette.outline}`,
    `--mp-primary-container: ${palette.primaryContainer}`,
    `--mp-on-primary-container: ${palette.onPrimaryContainer}`,
  ].join("; ");
}

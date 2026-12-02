import { Vibrant } from "node-vibrant/browser";
import type { Palette } from "@vibrant/color";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "preact/hooks";
import { usePlayer } from "@components";
import { getCssColorVariable, isDarkMode, parseColorToHsla } from "@utils";

export function useArtworkColors(enabled = true) {
  const {
    attributes: { entity_picture, entity_picture_local },
  } = usePlayer();

  const albumArt = enabled ? entity_picture_local || entity_picture : undefined;
  const albumArtRef = useRef<string | undefined>(undefined);
  const colorTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // State for average color
  const [palette, setPalette] = useState<Palette | null>(null);
  // Track dark mode state
  const [darkMode, setDarkMode] = useState(isDarkMode());

  // Handle image load to calculate average color
  const getColors = useCallback(() => {
    if (!enabled) return;
    if (albumArt && albumArt !== albumArtRef.current) {
      albumArtRef.current = albumArt;
      if (colorTimeoutRef.current) clearTimeout(colorTimeoutRef.current);
      // delay ensures we wait for the image to be loaded and rely on caching
      colorTimeoutRef.current = setTimeout(() => {
        if (albumArtRef.current !== albumArt) return;
        Vibrant.from(albumArt)
          .getPalette()
          .then(palette => {
            setPalette(palette);
          })
          .catch(e => {
            setPalette(null);
            console.error("Error getting color with Vibrant:", e);
          });
      }, 800);
    }
  }, [albumArt, enabled]);

  // Reset average color when album art changes or is cleared
  useEffect(() => {
    if (enabled && albumArt) {
      getColors();
    } else {
      albumArtRef.current = undefined;
      setPalette(null);
    }
    return () => {
      if (colorTimeoutRef.current) clearTimeout(colorTimeoutRef.current);
    };
  }, [albumArt, enabled, getColors]);

  // Listen for dark mode changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => setDarkMode(isDarkMode());

    // Set initial value
    setDarkMode(isDarkMode());

    // Add listener for changes
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  const extractHslFromCssVariable = useCallback((variableName: string) => {
    const color = getCssColorVariable(variableName);
    if (color) {
      const hsla = parseColorToHsla(color);
      if (!hsla) return null;
      return {
        h: hsla[0],
        s: hsla[1],
        l: hsla[2],
        a: hsla[3] ?? 1,
      };
    }
    return null;
  }, []);

  const userThemeHlsValues = useMemo(() => {
    const cardBackgroundColor =
      extractHslFromCssVariable("--md-sys-color-surface-container-low") ??
      extractHslFromCssVariable("--card-background-color");
    const haDialogSurfaceBackground = extractHslFromCssVariable(
      "--md-sys-color-surface-container-high"
    ) ??
      extractHslFromCssVariable("--ha-dialog-surface-background") ??
      extractHslFromCssVariable("--mdc-theme-surface") ?? {
        h: 0,
        s: 0,
        l: darkMode ? 0 : 100,
        a: 1,
      };
    const primaryColor =
      extractHslFromCssVariable("--md-sys-color-primary") ??
      extractHslFromCssVariable("--primary-color");
    const secondaryBackgroundColor =
      extractHslFromCssVariable("--md-sys-color-surface-container") ??
      extractHslFromCssVariable("--secondary-background-color");
    const dividerColor =
      extractHslFromCssVariable("--md-sys-color-outline-variant") ??
      extractHslFromCssVariable("--divider-color");

    return {
      cardBackgroundColor,
      haDialogSurfaceBackground,
      primaryColor,
      secondaryBackgroundColor,
      dividerColor,
    };
  }, [darkMode, extractHslFromCssVariable]);

  const cssVariablesLight = useMemo(() => {
    if (darkMode || !palette) return null;

    const artColor = palette.Vibrant;
    const variant = palette.LightVibrant ?? palette.Vibrant;
    const variantAlternative = palette.DarkVibrant ?? palette.Muted;
    if (!variant || !variantAlternative || !artColor) return null;

    const primaryVibrantHls = vibrantHslToHsl(variant.hsl);
    const primaryColor = {
      ...primaryVibrantHls,
      s: userThemeHlsValues.primaryColor?.s ?? primaryVibrantHls.s,
      l: userThemeHlsValues.primaryColor?.l ?? 50,
    };
    const surfaceColor = {
      ...primaryColor,
      s: userThemeHlsValues.cardBackgroundColor?.s ?? 4.35,
      l: userThemeHlsValues.cardBackgroundColor?.l ?? 95.49,
    };

    const onSurfaceColor = {
      ...getContrastingHsl(surfaceColor),
    };
    const secondaryTextCss = hslToCss({
      ...onSurfaceColor,
      l: onSurfaceColor.l * 1.1,
    });
    const dividerCss = hslToCss({
      ...surfaceColor,
      s: userThemeHlsValues.dividerColor?.s ?? surfaceColor.s,
      l: userThemeHlsValues.dividerColor?.l ?? 88,
      a: userThemeHlsValues.dividerColor?.a ?? 0.2,
    });
    const secondaryBgCss = hslToCss({
      ...onSurfaceColor,
      s: userThemeHlsValues.secondaryBackgroundColor?.s ?? onSurfaceColor.s,
      l: userThemeHlsValues.secondaryBackgroundColor?.l ?? 95,
    });
    const dialogBgCss = hslToCss({
      ...userThemeHlsValues.haDialogSurfaceBackground,
      h: primaryColor.h,
      a: 1,
    });

    return {
      artVars: {
        "--art-color": `${hslToCss(vibrantHslToHsl(artColor.hsl))}`,
        "--art-alternative-color": `${hslToCss(vibrantHslToHsl(variantAlternative.hsl))}`,
        "--art-surface-color": `${hslToCss(surfaceColor)}`,
      },
      haVars: {
        "--primary-color": `${hslToCss(primaryColor)}`,
        "--md-sys-color-primary": `${hslToCss(primaryColor)}`,
        "--ha-card-background": `${hslToCss(surfaceColor)}`,
        "--card-background-color": `${hslToCss(surfaceColor)}`,
        "--md-sys-color-surface-container-low": `${hslToCss(surfaceColor)}`,
        "--primary-text-color": `${hslToCss(onSurfaceColor)}`,
        "--md-sys-color-on-surface": `${hslToCss(onSurfaceColor)}`,
        "--secondary-text-color": secondaryTextCss,
        "--md-sys-color-on-surface-variant": secondaryTextCss,
        "--icon-primary-color": `${hslToCss(onSurfaceColor)}`,
        "--divider-color": dividerCss,
        "--md-sys-color-outline-variant": dividerCss,
        "--clear-background-color": `${hslToCss({ ...surfaceColor, l: 10 })}`,
        "--secondary-background-color": secondaryBgCss,
        "--md-sys-color-surface-container": secondaryBgCss,
        "--ha-dialog-surface-background": dialogBgCss,
        "--md-sys-color-surface-container-high": dialogBgCss,
      },
    };
  }, [palette, darkMode, userThemeHlsValues]);

  const cssVariablesDark = useMemo(() => {
    if (!darkMode || !palette) return null;

    const artColor = palette.Vibrant;
    const variant = palette.DarkVibrant ?? palette.Vibrant;
    const variantAlternative = palette.LightVibrant ?? palette.Muted;
    if (!variant || !variantAlternative || !artColor) return null;

    const primaryVibrantHls = vibrantHslToHsl(variant.hsl);
    const primaryColor = {
      ...primaryVibrantHls,
      s: userThemeHlsValues.primaryColor?.s ?? primaryVibrantHls.s,
      l: userThemeHlsValues.primaryColor?.l ?? 50,
      a: userThemeHlsValues.primaryColor?.a ?? 1,
    };
    const surfaceColor = {
      ...primaryColor,
      s: userThemeHlsValues.cardBackgroundColor?.s ?? 2.91,
      l: userThemeHlsValues.cardBackgroundColor?.l ?? 20.2,
      a: userThemeHlsValues.cardBackgroundColor?.a ?? 1,
    };

    const onSurfaceColor = {
      ...getContrastingHsl(surfaceColor),
    };
    const secondaryTextCss = hslToCss({
      ...onSurfaceColor,
      l: onSurfaceColor.l * 0.9,
    });
    const dividerCss = hslToCss({
      ...surfaceColor,
      s: userThemeHlsValues.dividerColor?.s ?? surfaceColor.s,
      l: userThemeHlsValues.dividerColor?.l ?? 25,
      a: userThemeHlsValues.dividerColor?.a ?? 0.2,
    });
    const secondaryBgCss = hslToCss({
      ...surfaceColor,
      s: userThemeHlsValues.secondaryBackgroundColor?.s ?? onSurfaceColor.s,
      l: userThemeHlsValues.secondaryBackgroundColor?.l ?? 19,
    });
    const dialogBgCss = hslToCss({
      ...userThemeHlsValues.haDialogSurfaceBackground,
      h: primaryColor.h,
      a: 1,
    });

    return {
      artVars: {
        "--art-color": `${hslToCss(vibrantHslToHsl(artColor.hsl))}`,
        "--art-alternative-color": `${hslToCss(vibrantHslToHsl(variantAlternative.hsl))}`,
        "--art-surface-color": `${hslToCss(surfaceColor)}`,
      },
      haVars: {
        "--primary-color": `${hslToCss(primaryColor)}`,
        "--md-sys-color-primary": `${hslToCss(primaryColor)}`,
        "--ha-card-background": `${hslToCss(surfaceColor)}`,
        "--card-background-color": `${hslToCss(surfaceColor)}`,
        "--md-sys-color-surface-container-low": `${hslToCss(surfaceColor)}`,
        "--primary-text-color": `${hslToCss(onSurfaceColor)}`,
        "--md-sys-color-on-surface": `${hslToCss(onSurfaceColor)}`,
        "--secondary-text-color": secondaryTextCss,
        "--md-sys-color-on-surface-variant": secondaryTextCss,
        "--icon-primary-color": `${hslToCss(onSurfaceColor)}`,
        "--divider-color": dividerCss,
        "--md-sys-color-outline-variant": dividerCss,
        "--clear-background-color": `${hslToCss({ ...surfaceColor, l: 0 })}`,
        "--secondary-background-color": secondaryBgCss,
        "--md-sys-color-surface-container": secondaryBgCss,
        "--ha-dialog-surface-background": dialogBgCss,
        "--md-sys-color-surface-container-high": dialogBgCss,
      },
    };
  }, [palette, darkMode, userThemeHlsValues]);

  return useMemo(
    () => ({
      artVars: darkMode
        ? cssVariablesDark?.artVars
        : cssVariablesLight?.artVars,
      haVars: darkMode ? cssVariablesDark?.haVars : cssVariablesLight?.haVars,
    }),
    [darkMode, cssVariablesDark, cssVariablesLight]
  );
}

const vibrantHslToHsl = (hls: number[]) => {
  const h = Math.round(hls[0] * 360);
  const s = Math.round(hls[1] * 100);
  const l = Math.round(hls[2] * 100);
  return { h, s, l };
};

const getContrastingHsl = ({
  h,
  s,
  l,
}: {
  h: number;
  s: number;
  l: number;
}) => {
  // Rotate hue by 180 degrees
  const newHue = (h + 180) % 360;
  // Get opposite lightness
  const newLightness = 100 - l;
  return { h: newHue, s, l: newLightness };
};

const hslToCss = ({
  h,
  s,
  l,
  a,
}: {
  h: number;
  s: number;
  l: number;
  a?: number;
}) => {
  return `hsla(${h}deg, ${s}%, ${l}%, ${a ? a : 1})`;
};

import { css, keyframes } from "@emotion/react";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";

export type ProgressBarProps = {
  min: number;
  max: number;
  value: number;
  isPlaying?: boolean;
  onSeek?: (seconds: number) => void;
  onScrubChange?: (seconds: number | null) => void;
};

let waveCounter = 0;

const waveScroll = keyframes({
  "0%": {
    transform: "translateX(0)",
  },
  "100%": {
    transform: "translateX(-20px)",
  },
});

const styles = {
  hitArea: css({
    position: "relative",
    width: "100%",
    padding: "8px 0",
    margin: "-8px 0",
    cursor: "pointer",
    touchAction: "none",
    userSelect: "none",
    WebkitUserSelect: "none",
    display: "flex",
    alignItems: "center",
    minHeight: "24px",
  }),
  root: css({
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
    height: "12px",
    width: "100%",
  }),
  activeWaveClip: css({
    position: "absolute",
    left: 0,
    top: "50%",
    transform: "translateY(-50%)",
    height: "12px",
    overflow: "hidden",
    pointerEvents: "none",
    transition: "width 1s linear",
  }),
  activeWaveSvg: css({
    display: "block",
    width: "100%",
    height: "12px",
  }),
  activeWaveRect: css({
    animation: `${waveScroll} 0.9s linear infinite`,
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
    },
  }),
  activeStraight: css({
    position: "absolute",
    left: 0,
    top: "50%",
    transform: "translateY(-50%)",
    height: "4px",
    borderRadius: "2px",
    backgroundColor:
      "var(--md-sys-color-primary, var(--primary-color, var(--secondary-text-color)))",
    pointerEvents: "none",
    transition: "width 1s linear",
  }),
  activeScrubbing: css({
    transition: "none",
  }),
  inactiveTrack: css({
    position: "absolute",
    right: 0,
    top: "50%",
    transform: "translateY(-50%)",
    height: "4px",
    borderRadius: "2px",
    backgroundColor:
      "var(--md-sys-color-secondary-container, var(--divider-color))",
    pointerEvents: "none",
    transition: "width 1s linear",
  }),
  stopDot: css({
    position: "absolute",
    right: 0,
    top: "50%",
    transform: "translateY(-50%)",
    width: "4px",
    height: "4px",
    borderRadius: "50%",
    backgroundColor:
      "var(--md-sys-color-primary, var(--primary-color, var(--secondary-text-color)))",
    pointerEvents: "none",
  }),
  thumb: css({
    position: "absolute",
    top: "50%",
    width: "4px",
    height: "16px",
    borderRadius: "9999px",
    backgroundColor:
      "var(--md-sys-color-primary, var(--primary-color, var(--primary-text-color)))",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.35)",
    zIndex: 2,
  }),
};

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
};

export const ProgressBar = ({
  min,
  max,
  value,
  isPlaying = false,
  onSeek,
  onScrubChange,
}: ProgressBarProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [scrubValue, setScrubValue] = useState<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const wavePatternId = useMemo(() => `m3e-wave-${++waveCounter}`, []);

  const effectiveValue = scrubValue ?? value;
  const rawPct = max <= min ? 0 : ((effectiveValue - min) / (max - min)) * 100;
  const percentage = Math.min(100, Math.max(0, rawPct));
  const isScrubbing = scrubValue !== null;
  const showWave = isPlaying && !prefersReducedMotion;

  const getValueFromClientX = (clientX: number): number => {
    const track = trackRef.current;
    if (!track || max <= min) return min;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return min;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return min + ratio * (max - min);
  };

  const renderTrackContents = () => {
    const gapPx = percentage > 0 && percentage < 100 ? 4 : 0;
    const activeWidth =
      percentage <= 0
        ? "0px"
        : percentage >= 100
          ? "100%"
          : `clamp(0px, calc(${percentage}% - ${gapPx}px), 100%)`;
    const inactiveWidth =
      percentage >= 100
        ? "0px"
        : percentage <= 0
          ? "100%"
          : `clamp(0px, calc(${100 - percentage}% - ${gapPx}px), 100%)`;

    return (
      <>
        {percentage > 0 &&
          (showWave ? (
            <div
              css={[
                styles.activeWaveClip,
                isScrubbing && styles.activeScrubbing,
              ]}
              style={{ width: activeWidth }}
            >
              <svg css={styles.activeWaveSvg} aria-hidden="true">
                <defs>
                  <pattern
                    id={wavePatternId}
                    width="20"
                    height="12"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 0 6 Q 5 2 10 6 T 20 6"
                      fill="none"
                      stroke="var(--md-sys-color-primary, var(--primary-color, var(--secondary-text-color)))"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </pattern>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width="calc(100% + 20px)"
                  height="12"
                  fill={`url(#${wavePatternId})`}
                  css={styles.activeWaveRect}
                />
              </svg>
            </div>
          ) : (
            <div
              css={[
                styles.activeStraight,
                isScrubbing && styles.activeScrubbing,
              ]}
              style={{ width: activeWidth }}
            />
          ))}
        {percentage < 100 && (
          <div
            css={[styles.inactiveTrack, isScrubbing && styles.activeScrubbing]}
            style={{ width: inactiveWidth }}
          >
            {percentage < 97 && <div css={styles.stopDot} />}
          </div>
        )}
      </>
    );
  };

  if (!onSeek) {
    return <div css={styles.root}>{renderTrackContents()}</div>;
  }

  const handlePointerDown = (e: PointerEvent) => {
    const target = e.currentTarget as HTMLDivElement;
    e.preventDefault();
    target.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    const nextVal = getValueFromClientX(e.clientX);
    setScrubValue(nextVal);
    onScrubChange?.(nextVal);
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (!draggingRef.current) return;
    const nextVal = getValueFromClientX(e.clientX);
    setScrubValue(nextVal);
    onScrubChange?.(nextVal);
  };

  const handlePointerUp = (e: PointerEvent) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const finalVal = getValueFromClientX(e.clientX);
    setScrubValue(null);
    onScrubChange?.(null);
    onSeek(finalVal);
  };

  return (
    <div
      css={styles.hitArea}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="slider"
      aria-label="Seek position"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(effectiveValue)}
    >
      <div ref={trackRef} data-progress-track="" css={styles.root}>
        {renderTrackContents()}
      </div>
      {isScrubbing && (
        <div css={styles.thumb} style={{ left: `${percentage}%` }} />
      )}
    </div>
  );
};

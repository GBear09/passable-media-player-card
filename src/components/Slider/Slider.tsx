import { Icon } from "@components/Icon";
import { css } from "@emotion/react";
import { getContrastingColor } from "@utils";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Fragment } from "preact/jsx-runtime";

export type SliderProps = {
  min: number;
  max: number;
  step: number;
  value: number;
  sliderSize?: SliderSize;
  showStepButtons?: boolean;
  className?: string;
  onStepButtonClick?: (stepDirection: "increment" | "decrement") => void;
  unit?: string;
  onChange: (value: number) => void;
};

export type SliderSize =
  | "xx-small"
  | "x-small"
  | "small"
  | "medium"
  | "large"
  | "x-large"
  | "xx-large";

const getSliderSize = (sliderSize: SliderSize): number => {
  switch (sliderSize) {
    case "xx-small":
      return 12;
    case "x-small":
      return 18;
    case "small":
      return 24;
    case "medium":
      return 32;
    case "large":
      return 48;
    case "x-large":
      return 80;
    case "xx-large":
      return 120;
    default:
      return 32;
  }
};

const DRAG_THRESHOLD_PX = 4;

const styles = {
  root: css({
    width: "100%",
    position: "relative",
    userSelect: "none",
    WebkitUserSelect: "none",
    display: "flex",
    alignItems: "center",
    minHeight: "32px",
  }),
  track: css({
    position: "relative",
    width: "100%",
    height: "16px",
    cursor: "pointer",
    touchAction: "none",
    WebkitTapHighlightColor: "transparent",
    display: "flex",
    alignItems: "center",
    "&:focus-visible": {
      outline:
        "var(--wa-focus-ring, 2px solid var(--md-sys-color-primary, var(--primary-color)))",
      outlineOffset: "4px",
      borderRadius: "8px",
    },
  }),
  activeTrack: css({
    position: "absolute",
    left: 0,
    top: 0,
    height: "100%",
    backgroundColor: "var(--md-sys-color-primary, var(--primary-color))",
    borderRadius: "8px 2px 2px 8px",
    pointerEvents: "none",
    transition: "width 0.05s linear",
  }),
  inactiveTrack: css({
    position: "absolute",
    right: 0,
    top: 0,
    height: "100%",
    backgroundColor:
      "var(--md-sys-color-secondary-container, rgba(128, 128, 128, 0.24))",
    borderRadius: "2px 8px 8px 2px",
    pointerEvents: "none",
    transition: "width 0.05s linear",
  }),
  stopDot: css({
    position: "absolute",
    right: "6px",
    top: "50%",
    transform: "translateY(-50%)",
    width: "4px",
    height: "4px",
    borderRadius: "50%",
    backgroundColor: "var(--md-sys-color-primary, var(--primary-color))",
    pointerEvents: "none",
  }),
  handle: css({
    position: "absolute",
    top: "50%",
    width: "4px",
    height: "28px",
    borderRadius: "9999px",
    backgroundColor: "var(--md-sys-color-primary, var(--primary-color))",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    zIndex: 2,
    transition:
      "width 150ms cubic-bezier(0.31, 0.94, 0.34, 1), height 150ms cubic-bezier(0.31, 0.94, 0.34, 1), left 0.05s linear",
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  }),
  handleDragging: css({
    width: "2px",
    height: "32px",
    transition:
      "width 150ms cubic-bezier(0.31, 0.94, 0.34, 1), height 150ms cubic-bezier(0.31, 0.94, 0.34, 1)",
  }),
  tooltip: css({
    position: "absolute",
    bottom: "calc(100% + 8px)",
    marginLeft: "-7px",
    backgroundColor: "var(--md-sys-color-primary, var(--primary-color))",
    color: "var(--slider-on-fill-color)",
    padding: "2px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: 600,
    lineHeight: "1.6",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    transition: "left 0.05s, transform 0.12s ease-out",
    zIndex: 3,
    "&::after": {
      content: '""',
      position: "absolute",
      top: "100%",
      left: "50%",
      transform: "translateX(-50%)",
      border: "4px solid transparent",
      borderTopColor: "var(--md-sys-color-primary, var(--primary-color))",
    },
  }),
  stepButton: css({
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    opacity: 0.8,
    pointerEvents: "none",
    zIndex: 3,
  }),
  incrementButton: css({
    right: "4px",
  }),
  decrementButton: css({
    left: "4px",
    "--icon-primary-color": "var(--slider-on-fill-color)",
  }),
};

export const Slider = ({
  min,
  max,
  step,
  value,
  unit,
  sliderSize = "medium",
  showStepButtons = false,
  className,
  onStepButtonClick,
  onChange,
}: SliderProps) => {
  const [internalValue, setInternalValue] = useState<number>(value);
  const [isDragging, setIsDragging] = useState(false);
  const [tooltipLean, setTooltipLean] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const debounceTimeout = useRef<NodeJS.Timeout | undefined>();
  const dragRef = useRef<{
    startX: number;
    startValue: number;
    hasMoved: boolean;
    prevClientX: number;
  } | null>(null);

  useEffect(() => {
    if (!dragRef.current && value !== internalValue) {
      setInternalValue(value);
    }
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps -- `internalValue` intentionally omitted: including it would cause an infinite sync loop

  useEffect(() => {
    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    };
  }, []);

  const snapToStep = (val: number): number => {
    const stepped = Math.round((val - min) / step) * step + min;
    return Math.max(min, Math.min(max, stepped));
  };

  const fillPercent = ((internalValue - min) / (max - min)) * 100;

  const handlePointerDown = (e: PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    track.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startValue: internalValue,
      hasMoved: false,
      prevClientX: e.clientX,
    };
  };

  const handlePointerMove = (e: PointerEvent) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track) return;

    const dx = e.clientX - drag.startX;
    if (!drag.hasMoved) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      // Threshold crossed — anchor startX here so there's no jump
      drag.hasMoved = true;
      drag.startX = e.clientX;
      drag.startValue = internalValue;
      setIsDragging(true);
      return;
    }

    const instantDx = e.clientX - drag.prevClientX;
    drag.prevClientX = e.clientX;
    const lean = -Math.max(-15, Math.min(15, instantDx * 0.8));
    setTooltipLean(lean);

    const trackWidth = track.getBoundingClientRect().width;
    const valueDelta = (dx / trackWidth) * (max - min);
    const newValue = snapToStep(drag.startValue + valueDelta);
    setInternalValue(newValue);

    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => onChange(newValue), 250);
  };

  const handlePointerUp = (e: PointerEvent) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track) return;

    if (!drag.hasMoved) {
      // Tap: step in the direction relative to the thumb position
      const rect = track.getBoundingClientRect();
      const thumbX = rect.left + (fillPercent / 100) * rect.width;

      if (e.clientX <= thumbX) {
        if (onStepButtonClick) {
          onStepButtonClick("decrement");
        } else {
          const newVal = snapToStep(internalValue - step);
          setInternalValue(newVal);
          onChange(newVal);
        }
      } else {
        if (onStepButtonClick) {
          onStepButtonClick("increment");
        } else {
          const newVal = snapToStep(internalValue + step);
          setInternalValue(newVal);
          onChange(newVal);
        }
      }
    } else {
      // End of drag — commit final value immediately
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      onChange(internalValue);
    }

    dragRef.current = null;
    setIsDragging(false);
    setTooltipLean(0);
  };

  const thickness = Math.max(16, Math.min(getSliderSize(sliderSize), 16));
  const clampedFill = Math.max(0, Math.min(100, fillPercent));
  const handleHalf = isDragging ? 1 : 2;
  const gapPx = 6 + handleHalf;
  const decimals = step % 1 !== 0 ? 1 : 0;
  const displayValue = `${internalValue.toFixed(decimals)}${unit ?? ""}`;
  const onFillColor = useMemo(() => getContrastingColor("--primary-color"), []);

  return (
    <div
      css={styles.root}
      className={className}
      style={{ "--slider-on-fill-color": onFillColor }}
    >
      <div
        ref={trackRef}
        css={styles.track}
        style={{ height: `${thickness}px` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={internalValue}
        aria-orientation="horizontal"
        tabIndex={0}
      >
        {clampedFill > 0 && (
          <div
            css={styles.activeTrack}
            style={{
              width: `clamp(0px, calc(${clampedFill}% - ${gapPx}px), 100%)`,
              transition: isDragging ? "none" : undefined,
            }}
          />
        )}
        {clampedFill < 100 && (
          <div
            css={styles.inactiveTrack}
            style={{
              width: `clamp(0px, calc(${100 - clampedFill}% - ${gapPx}px), 100%)`,
              transition: isDragging ? "none" : undefined,
            }}
          >
            {clampedFill < 97 && <div css={styles.stopDot} />}
          </div>
        )}
        <div
          css={[styles.handle, isDragging && styles.handleDragging]}
          style={{
            left: `${clampedFill}%`,
            transition: isDragging
              ? "width 150ms cubic-bezier(0.31, 0.94, 0.34, 1), height 150ms cubic-bezier(0.31, 0.94, 0.34, 1)"
              : undefined,
          }}
        />
      </div>
      {isDragging && (
        <div
          css={styles.tooltip}
          style={{
            left: `${fillPercent}%`,
            transform: `translateX(-50%) rotate(${tooltipLean}deg)`,
          }}
        >
          {displayValue}
        </div>
      )}
      {showStepButtons && (
        <Fragment>
          {fillPercent < 10 ? null : (
            <Icon
              size="x-small"
              icon={"mdi:minus"}
              css={[styles.stepButton, styles.decrementButton]}
            />
          )}
          {fillPercent > 90 ? null : (
            <Icon
              size="x-small"
              icon={"mdi:plus"}
              css={[styles.stepButton, styles.incrementButton]}
            />
          )}
        </Fragment>
      )}
    </div>
  );
};

import { ButtonHTMLAttributes, JSX, forwardRef } from "preact/compat";
import { css } from "@emotion/react";
import { Spinner } from "@components";
import { theme } from "@constants";

export type ButtonSize =
  | "xxx-small"
  | "xx-small"
  | "x-small"
  | "small"
  | "medium"
  | "large"
  | "x-large"
  | "xx-large";

export type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "ref"
> & {
  icon: string;
  size?: ButtonSize;
  disabled?: boolean;
  selected?: boolean;
  loading?: boolean;
  renderLongPressIndicator?: () => JSX.Element | null;
};

const styles = {
  root: css({
    position: "relative",
    overflow: "hidden",
    background: "none",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    transition: `background-color ${theme.motion.effectsFast}, border-radius ${theme.motion.spatialFast}, transform ${theme.motion.spatialFast}`,
    padding: 4,
    minWidth: "var(--mmpc-icon-button-size)",
    minHeight: "var(--mmpc-icon-button-size)",
    aspectRatio: "1",
    color: theme.colors.onCard,
    touchAction: "manipulation", // iOS fixes for stuck hover states
    "-webkit-tap-highlight-color": "transparent",
    "@media (hover: hover)": {
      "&:hover:not(:disabled)": {
        backgroundColor:
          "var(--md-sys-color-outline-variant, var(--divider-color, rgba(0, 0, 0, 0.2)))",
      },
    },
    "&:active:not(:disabled)": {
      backgroundColor:
        "var(--md-sys-color-outline-variant, var(--divider-color, rgba(0, 0, 0, 0.1)))",
      borderRadius: "var(--md-sys-shape-corner-medium, 12px)",
      transform: "scale(0.95)",
    },
    "&:focus-visible": {
      outline:
        "var(--wa-focus-ring, 2px solid var(--md-sys-color-primary, var(--primary-color)))",
      outlineOffset: "2px",
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
      "&:active:not(:disabled)": {
        transform: "none",
      },
    },
    "> ha-icon": {
      "--mdc-icon-size": "var(--mmpc-icon-button-size)",
      width: "var(--mmpc-icon-button-size)",
      display: "flex",
      pointerEvents: "none",
    },
  }),
  rootSmallMorph: css({
    "&:active:not(:disabled)": {
      borderRadius: "var(--md-sys-shape-corner-small, 8px)",
    },
  }),
  rootSelected: css({
    backgroundColor:
      "var(--md-sys-color-outline-variant, var(--divider-color, rgba(0, 0, 0, 0.1)))",
    margin: -4,
    padding: 8,
  }),
  rootDisabled: css({
    cursor: "not-allowed",
    color: "var(--disabled-text-color, #999)",
    opacity: 0.5,
  }),
  rootXxsmall: css({
    padding: 0,
  }),
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      size = "medium",
      disabled = false,
      loading = false,
      selected = false,
      style = {},
      className,
      renderLongPressIndicator,
      ...buttonProps
    },
    ref
  ) => {
    const isSmallSize =
      size === "xxx-small" ||
      size === "xx-small" ||
      size === "x-small" ||
      size === "small";

    return (
      <button
        disabled={disabled}
        css={[
          styles.root,
          isSmallSize && styles.rootSmallMorph,
          disabled && styles.rootDisabled,
          size === "xx-small" && styles.rootXxsmall,
          selected && styles.rootSelected,
        ]}
        style={{
          "--mmpc-icon-button-size": `${getButtonSize(size)}px`,
          ...(typeof style === "object" ? style : {}),
        }}
        className={className}
        {...buttonProps}
        ref={ref}
      >
        <ha-ripple />
        {loading ? <Spinner size={size} /> : <ha-icon icon={icon} />}
        {renderLongPressIndicator && renderLongPressIndicator()}
      </button>
    );
  }
);

const getButtonSize = (size: ButtonSize) => {
  switch (size) {
    case "xxx-small":
      return 8;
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
  }
};

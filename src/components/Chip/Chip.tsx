import { ButtonHTMLAttributes, forwardRef } from "preact/compat";
import { Icon, Spinner } from "@components";
import { css } from "@emotion/react";
import { theme } from "@constants";

const styles = {
  root: css({
    position: "relative",
    overflow: "hidden",
    background: "none",
    border: "none",
    display: "flex",
    flex: "0 0 auto",
    flexShrink: 0,
    flexDirection: "row",
    height: "32px",
    fontSize: "13px",
    fontWeight: 500,
    lineHeight: "32px",
    padding: "0 12px",
    borderRadius: "16px",
    color: `var(--mmpc-chip-foreground, ${theme.colors.card})`,
    backgroundColor: `var(--mmpc-chip-background, ${theme.colors.onCard})`,
    "--icon-primary-color": `var(--mmpc-chip-foreground, ${theme.colors.card})`,
    borderColor: `var(--mmpc-chip-border, ${theme.colors.onCardDivider})`,
    borderStyle: "solid",
    borderWidth: 0,
    marginRight: "5px",
    alignItems: "center",
    gap: "4px",
    whiteSpace: "nowrap",
    textWrap: "nowrap",
    cursor: "pointer",
    transition: `opacity ${theme.motion.effectsFast}, background-color ${theme.motion.effectsFast}, border-radius ${theme.motion.spatialFast}, transform ${theme.motion.spatialFast}`,
    "&:hover:not(:disabled)": {
      opacity: 0.85,
    },
    "&:active:not(:disabled)": {
      borderRadius: "var(--md-sys-shape-corner-small, 8px)",
      transform: "scale(0.97)",
    },
    "&:focus-visible": {
      outline:
        "var(--wa-focus-ring, 2px solid var(--md-sys-color-primary, var(--primary-color)))",
      outlineOffset: "2px",
    },
    "&:disabled": {
      opacity: 0.55,
      cursor: "not-allowed",
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
      "&:active:not(:disabled)": {
        transform: "none",
      },
    },
    opacity: 1,
    "& ha-icon": {
      pointerEvents: "none",
    },
  }),
  rootInvertedColors: css({
    color: `var(--mmpc-chip-background, ${theme.colors.onCard})`,
    backgroundColor: `var(--mmpc-chip-foreground, ${theme.colors.card})`,
    "--icon-primary-color": `var(--mmpc-chip-background, ${theme.colors.onCard})`,
  }),
  rootWithBorder: css({
    borderWidth: "1px",
  }),
  rootSmall: css({
    height: "24px",
    fontSize: "12px",
    lineHeight: "24px",
    padding: "0 8px",
    borderRadius: "12px",
  }),
  rootLoading: css({
    opacity: 0.8,
  }),
};

export type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "ref"> & {
  loading?: boolean;
  icon?: string;
  iconPosition?: "left" | "right";
  size?: "small" | "medium";
  invertedColors?: boolean;
  border?: boolean;
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  (
    {
      loading,
      icon,
      iconPosition = "left",
      size = "medium",
      invertedColors = false,
      border = false,
      children,
      ...buttonProps
    },
    ref
  ) => {
    const renderIcon = () => {
      if (loading) {
        return <Spinner size="x-small" />;
      }
      if (icon) {
        return <Icon size="x-small" icon={icon} />;
      }
    };

    return (
      <button
        css={[
          styles.root,
          size === "small" && styles.rootSmall,
          invertedColors && styles.rootInvertedColors,
          border && styles.rootWithBorder,
          loading && styles.rootLoading,
        ]}
        {...buttonProps}
        ref={ref}
      >
        <ha-ripple />
        {iconPosition === "left" && renderIcon()}
        {children}
        {iconPosition === "right" && renderIcon()}
      </button>
    );
  }
);

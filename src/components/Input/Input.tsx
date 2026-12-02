import { Icon } from "@components/Icon";
import { theme } from "@constants";
import { css, keyframes } from "@emotion/react";
import { CSSProperties } from "preact";

interface InputProps {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  type?: string;
  label?: string;
  name?: string;
  loading?: boolean;
  className?: string;
  style?: CSSProperties;
}

const spinAnimation = keyframes({
  "0%": {
    transform: "rotate(0deg)",
  },
  "100%": {
    transform: "rotate(360deg)",
  },
});

const styles = {
  root: css({
    display: "flex",
    position: "relative",
  }),
  label: css({
    display: "block",
    marginBottom: "8px",
    color: theme.colors.onCard,
    fontSize: "14px",
    fontWeight: 500,
  }),
  input: css({
    "--input-text-color": theme.colors.onCard,
    "--input-bg-color": "transparent",
    "--input-border-color":
      "var(--md-sys-color-outline, var(--divider-color, rgba(128, 128, 128, 0.5)))",
    "--input-focus-border-color":
      "var(--md-sys-color-primary, var(--primary-color, var(--secondary-text-color)))",
    "--input-disabled-bg-color": "var(--disabled-color)",
    "--input-disabled-text-color": "var(--disabled-text-color)",
    width: "100%",
    minHeight: "42px",
    boxSizing: "border-box",
    padding: "8px 12px",
    color: "var(--input-text-color)",
    backgroundColor: "var(--input-bg-color)",
    border: "1px solid var(--input-border-color)",
    borderRadius: "4px",
    fontSize: "14px",
    transition: "border-color 150ms ease, box-shadow 150ms ease",
    "&:focus": {
      outline: "none",
      borderColor: "var(--input-focus-border-color)",
      boxShadow: "inset 0 0 0 1px var(--input-focus-border-color)",
    },
    "&:focus-visible": {
      outline:
        "var(--wa-focus-ring, 2px solid var(--md-sys-color-primary, var(--primary-color)))",
      outlineOffset: "1px",
    },
    "&:disabled": {
      backgroundColor: "var(--input-disabled-bg-color)",
      color: "var(--input-disabled-text-color)",
      cursor: "not-allowed",
    },
  }),
  icon: css({
    position: "absolute",
    right: "16px",
    top: "50%",
    transform: "translateY(-50%)",
    "& ha-icon": {
      pointerEvents: "none",
      animation: `${spinAnimation} 1s linear infinite`,
    },
  }),
};

export const Input = ({
  value = "",
  placeholder,
  onChange,
  disabled,
  type = "text",
  label,
  name,
  loading = false,
  className,
  style,
}: InputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.((e.target as HTMLInputElement).value);
  };

  return (
    <div css={styles.root} className={className} style={style}>
      {label && <label css={styles.label}>{label}</label>}
      <input
        css={styles.input}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        disabled={disabled}
        type={type}
        name={name}
      />
      {loading && <Icon size="x-small" icon="mdi:loading" css={styles.icon} />}
    </div>
  );
};

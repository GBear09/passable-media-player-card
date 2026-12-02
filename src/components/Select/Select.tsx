import { Icon } from "@components/Icon";
import { OverlayMenu } from "@components/OverlayMenu/OverlayMenu";
import { theme } from "@constants";
import { css } from "@emotion/react";
import { CSSProperties } from "preact";
import { useMemo } from "preact/hooks";

export type SelectItem = {
  label: string;
  value: string;
  icon?: string;
};

interface SelectProps {
  options: SelectItem[];
  value?: string;
  placeholder?: string;
  onChange: (value: SelectItem) => void;
  hideSelectedCopy?: boolean;
  disabled?: boolean;
  type?: string;
  label?: string;
  name?: string;
  className?: string;
  style?: CSSProperties;
}

const styles = {
  root: css({
    display: "flex",
    position: "relative",
    flexShrink: 0,
  }),
  label: css({
    display: "block",
    marginBottom: "8px",
    color: theme.colors.onCard,
    fontSize: "14px",
    fontWeight: 500,
  }),
  trigger: css({
    position: "relative",
    overflow: "hidden",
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
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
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
};

export const Select = ({
  value = "",
  options = [],
  placeholder,
  hideSelectedCopy = false,
  onChange,
  disabled,
  label,
  className,
  style,
}: SelectProps) => {
  const selectedItem: SelectItem = useMemo(() => {
    return (
      options.find(item => item.value === value) || {
        label: placeholder ?? "Please choose..",
        value: "",
      }
    );
  }, [value, options, placeholder]);

  return (
    <div css={styles.root} className={className} style={style}>
      {label && <label css={styles.label}>{label}</label>}
      <OverlayMenu
        menuItems={
          disabled
            ? []
            : options.map(option => ({
                label: option.label,
                icon: option.icon,
                selected: option.value === value,
                onClick: () => {
                  if (onChange) onChange(option);
                },
              }))
        }
        renderTrigger={triggerProps => (
          <button css={styles.trigger} disabled={disabled} {...triggerProps}>
            <ha-ripple />
            {selectedItem.icon && (
              <Icon icon={selectedItem.icon} size={"x-small"} />
            )}
            {!hideSelectedCopy && selectedItem.label}
          </button>
        )}
      />
    </div>
  );
};

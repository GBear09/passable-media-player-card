import { css } from "@emotion/react";
import { FC } from "preact/compat";

export type FormSelect = {
  options: { name: string; value: string }[];
  onSelected: (value: string) => void;
  selected: string;
};

const selectStyle = css({
  width: "100%",
  minHeight: "42px",
  boxSizing: "border-box",
  padding: "8px 12px",
  backgroundColor: "transparent",
  color: "var(--primary-text-color)",
  border:
    "1px solid var(--md-sys-color-outline, var(--divider-color, rgba(128, 128, 128, 0.5)))",
  borderRadius: "4px",
  fontSize: "14px",
  fontFamily: "inherit",
  "&:focus": {
    outline: "none",
    borderColor: "var(--md-sys-color-primary, var(--primary-color))",
    boxShadow:
      "inset 0 0 0 1px var(--md-sys-color-primary, var(--primary-color))",
  },
});

export const FormSelect: FC<FormSelect> = ({
  options,
  onSelected,
  selected,
}) => {
  return (
    <select
      css={selectStyle}
      value={selected}
      onChange={e => onSelected((e.target as HTMLSelectElement).value)}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.name}
        </option>
      ))}
    </select>
  );
};

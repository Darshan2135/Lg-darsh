import { Select, MenuItem } from "@mui/material";
import type { FocusEventHandler } from "react";

import type { SelectChangeEvent } from "@mui/material/Select";
import type { ComponentProps } from "react";

import chevronIcon from "../../../assets/images/Icon _ chevron-down.svg";
import { customSelectStyles } from "../../../themes/theme";

export type SelectOption = {
  label: string;
  value: string;
};

type CustomSelectProps = {
  value: string;
  id?: string;
  options: SelectOption[];
  onChange: (event: SelectChangeEvent<string>) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  helperTextId?: string;
  labelId?: string;
  disabled?: boolean;
  error?: boolean;
  name?: string;
};

// Custom dropdown icon
function DropdownIcon(props: ComponentProps<"svg">) {
  return (
    <img src={chevronIcon} alt="" className={props.className} style={customSelectStyles.icon} />
  );
}

export default function CustomSelect({
  value,
  id,
  options,
  onChange,
  helperTextId,
  labelId,
  disabled = false,
  error = false,
  onBlur,
  name,
}: CustomSelectProps) {
  return (
    <Select<string>
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      disabled={disabled}
      error={error}
      labelId={labelId}
      SelectDisplayProps={{
        "aria-describedby": helperTextId,
        "aria-invalid": error ? "true" : undefined,
      }}
      displayEmpty
      IconComponent={DropdownIcon}
    >
      <MenuItem value="">Select an option</MenuItem>

      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  );
}

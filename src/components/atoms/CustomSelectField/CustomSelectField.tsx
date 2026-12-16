import { Box } from "@mui/material";
import type { FocusEventHandler } from "react";
import type { SelectChangeEvent } from "@mui/material/Select";

import CustomLabel from "../CustomLabel/CustomLabel";
import CustomSelect from "../CustomSelect/CustomSelect";
import InputHelper from "../InputHelper/InputHelper";

import type { SelectOption } from "../CustomSelect/CustomSelect";
import { customSelectFieldStyles } from "../../../themes/theme";

type CustomSelectFieldProps = {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (event: SelectChangeEvent<string>) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  required?: boolean;
  disabled?: boolean;
  helperText?: string;
  helperTextId?: string;
  errorMessage?: string;
};

export default function CustomSelectField({
  id,
  label,
  value,
  options,
  onChange,
  onBlur,
  required = false,
  disabled = false,
  helperText,
  helperTextId,
  errorMessage,
}: CustomSelectFieldProps) {
  const hasError = Boolean(errorMessage);
  const resolvedHelperTextId =
    helperTextId ?? (errorMessage || helperText ? `${id}-helper` : undefined);
  const labelId = `${id}-label`;

  return (
    <Box sx={customSelectFieldStyles.container}>
      {/* Label */}
      <CustomLabel id={labelId} htmlFor={id} required={required}>
        {label}
      </CustomLabel>

      {/* Dropdown */}
      <CustomSelect
        id={id}
        name={id}
        value={value}
        options={options}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        error={hasError}
        labelId={labelId}
        helperTextId={resolvedHelperTextId}
      />

      {/* Helper or Error Message */}
      {(errorMessage || helperText) && (
        <InputHelper
       id={resolvedHelperTextId ?? `${id}-helper`}
       error={hasError}
        >
     {errorMessage || helperText}
      </InputHelper>
      )}
    </Box>
  );
}

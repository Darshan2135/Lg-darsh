import { Box, InputAdornment } from "@mui/material";
import type { ReactNode } from "react";
import type { TextFieldProps } from "@mui/material/TextField";

import CustomLabel from "../../atoms/labels/customlabel";
import CustomInput from "../../atoms/input/custominput";
import InputHelper from "../../atoms/inputhelper/inputhelper";


type ProfileInputFieldProps = {
  id: string;
  label: string;
  placeholder?: string;
  helperText?: string;
  icon?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: TextFieldProps["onChange"];
};

export default function ProfileInputField({
  id,
  label,
  placeholder,
  helperText,
  icon,
  required = false,
  disabled = false,
  value,
  defaultValue,
  onChange,
}: ProfileInputFieldProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1,
        width: 280,
      }}
    >
      <CustomLabel htmlFor={id} required={required}>
        {label}
      </CustomLabel>

      <CustomInput
        id={id}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        slotProps={{
          input: {
            startAdornment: icon ? (
              <InputAdornment position="start"
              sx={{
                marginRight: "1px",
             }}>
                {icon}
              </InputAdornment>
            ) : undefined,
          },
        }}
      />

      {helperText && (
        <InputHelper>{helperText}</InputHelper>
      )}
    </Box>
  );
}
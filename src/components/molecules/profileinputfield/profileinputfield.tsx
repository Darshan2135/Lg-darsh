import { Box, InputAdornment } from "@mui/material";
import type { ReactNode } from "react";
import type { TextFieldProps } from "@mui/material/TextField";

import CustomLabel from "../../atoms/CustomLabel/CustomLabel";
import CustomInput from "../../atoms/CustomInput/CustomInput";
import InputHelper from "../../atoms/InputHelper/InputHelper";
import { profileInputFieldStyles } from "../../../themes/theme";

type ProfileInputFieldProps = {
  id: string;
  label: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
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
  errorMessage,
  icon,
  required = false,
  disabled = false,
  value,
  defaultValue,
  onChange,
}: ProfileInputFieldProps) {
  return (
    <Box sx={profileInputFieldStyles.container}>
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
        error={Boolean(errorMessage)}
        slotProps={{
          input: {
            startAdornment: icon ? (
              <InputAdornment position="start" sx={profileInputFieldStyles.inputAdornment}>
                {icon}
              </InputAdornment>
            ) : undefined,
          },
          htmlInput: {
            "aria-describedby": errorMessage || helperText ? `${id}-helper` : undefined,
            "aria-invalid": Boolean(errorMessage),
          },
        }}
      />

      {(errorMessage || helperText) && (
        <InputHelper id={`${id}-helper`} error={Boolean(errorMessage)}>
          {errorMessage || helperText}
        </InputHelper>
      )}
    </Box>
  );
}

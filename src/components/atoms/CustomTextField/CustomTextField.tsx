import { Box } from "@mui/material";
import type { TextFieldProps } from "@mui/material/TextField";

import CustomLabel from "../CustomLabel/CustomLabel";
import CustomInput from "../CustomInput/CustomInput";
import InputHelper from "../InputHelper/InputHelper";
import { textFieldStyles } from "../../../themes/theme";

type CustomTextFieldProps = {
  id: string;
  label: string;
  type?: "text" | "email" | "number";
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: TextFieldProps["onChange"];
  onBlur?: TextFieldProps["onBlur"];
  helperText?: string;
  errorMessage?: string;
};

export default function CustomTextField({
  id,
  label,
  type = "text",
  placeholder,
  required = false,
  disabled = false,
  value,
  defaultValue,
  onChange,
  onBlur,
  helperText,
  errorMessage,
}: CustomTextFieldProps) {
  const hasError = Boolean(errorMessage);

  return (
    <Box sx={textFieldStyles.container}>
      {/* Label */}
      <CustomLabel htmlFor={id} required={required}>
        {label}
      </CustomLabel>

      {/* Input */}
      <CustomInput
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        onBlur={onBlur}
        {...(value !== undefined ? { value } : { defaultValue })}
        onChange={onChange}
        error={hasError}
        slotProps={{
          htmlInput: {
            "aria-describedby": errorMessage || helperText ? `${id}-helper` : undefined,
            "aria-invalid": hasError,
          },
        }}
      />

      {/* Helper or Error Message */}
      {(errorMessage || helperText) && (
        <InputHelper id={`${id}-helper`} error={hasError}>
          {errorMessage || helperText}
        </InputHelper>
      )}
    </Box>
  );
}

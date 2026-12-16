import { useState } from "react";
import type { FormEvent } from "react";

import { Box, Stack } from "@mui/material";

import CustomTextField from "../../atoms/CustomTextField/CustomTextField";
import CustomSelectField from "../../atoms/CustomSelectField/CustomSelectField";
import CustomButton from "../../atoms/CustomButton/CustomButton";

import type { FormConfig, FormValues, FormFieldConfig } from "./formTypes";

// ==========================================
// 1. FORM BUILDER PROPS
// ==========================================

type FormBuilderProps = {
  config: FormConfig;
  onSubmit?: (values: FormValues) => void;
};

// ==========================================
// 2. CREATE DEFAULT VALUES
// ==========================================

const getDefaultValues = (config: FormConfig): FormValues => {
  return Object.fromEntries(config.fields.map((field) => [field.name, field.defaultValue ?? ""]));
};

// ==========================================
// 3. FORM BUILDER COMPONENT
// ==========================================

export default function FormBuilder({ config, onSubmit }: FormBuilderProps) {
  // Store form values
  const [formData, setFormData] = useState<FormValues>(() => getDefaultValues(config));

  // Store validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ========================================
  // 4. HANDLE FIELD CHANGES
  // ========================================

  const handleChange = (name: string, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Clear error for the edited field
    setErrors((previous) => {
      const updatedErrors = { ...previous };

      delete updatedErrors[name];

      return updatedErrors;
    });
  };

  // ==========================================
  //5.1 VALIDATE ONE FIELD
  // ==========================================

  const validateField = (field: FormFieldConfig, value: string): string => {
    // Skip disabled fields
    if (field.disabled) {
      return "";
    }

    const trimmedValue = value.trim();

    // Required validation
    if (field.isRequired && !trimmedValue) {
      return field.errorMessage ?? "This field is required";
    }

    // Optional empty fields are valid
    if (!trimmedValue) {
      return "";
    }

    // Email validation
    if (field.validation === "email" || (field.type === "email" && !field.validation)) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(trimmedValue)) {
        return field.validationErrorMessage ?? "Enter a valid email address";
      }
    }

    // Number validation
    if (field.validation === "numbersOnly" || (field.type === "number" && !field.validation)) {
      const numberPattern = /^\d+$/;

      if (!numberPattern.test(trimmedValue)) {
        return field.validationErrorMessage ?? "Only numbers are allowed";
      }
    }

    // Letters-only validation
    if (field.validation === "lettersOnly") {
      const namePattern = /^[\p{L} ]+$/u;

      if (!namePattern.test(trimmedValue)) {
        return field.validationErrorMessage ?? "Only letters are allowed";
      }
    }

    // Dropdown validation
    if (field.type === "select") {
      const validOption = field.options?.some((option) => option.value === trimmedValue);

      if (!validOption) {
        return field.validationErrorMessage ?? "Select a valid option";
      }
    }

    // No validation errors
    return "";
  };

  // ==========================================
  //  5.2 VALIDATE COMPLETE FORM
  // ==========================================

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    config.fields.forEach((field) => {
      const value = formData[field.name] ?? "";

      const error = validateField(field, value);

      if (error) {
        newErrors[field.name] = error;
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ========================================
  // 6. HANDLE SUBMIT
  // ========================================

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (validateForm()) {
      onSubmit?.(formData);
    }
  };

  // ========================================
  // 7. HANDLE RESET
  // ========================================

  const handleReset = () => {
    setFormData(getDefaultValues(config));
    setErrors({});
  };

  // ==========================================
  // VALIDATE WHEN USER LEAVES A FIELD
  // ==========================================

  const handleBlur = (field: FormFieldConfig, value: string) => {
    const error = validateField(field, value);

    setErrors((previous) => {
      const updatedErrors = { ...previous };

      if (error) {
        updatedErrors[field.name] = error;
      } else {
        delete updatedErrors[field.name];
      }

      return updatedErrors;
    });
  };

  // ========================================
  // 8. RENDER DYNAMIC FORM
  // ========================================

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        width: "100%",
        maxWidth: "600px",
        padding: 3,
      }}
    >
      {/* DYNAMIC FIELDS */}

      {config.fields.map((field) => (
        <Box key={field.name}>
          {/* TEXT, EMAIL AND NUMBER FIELDS */}

          {field.type !== "select" && (
            <CustomTextField
              id={field.name}
              label={field.title}
              type={field.type}
              required={field.isRequired}
              value={formData[field.name] ?? ""}
              disabled={field.disabled}
              placeholder={field.placeholder}
              onChange={(event) => handleChange(field.name, event.target.value)}
              onBlur={(event) => handleBlur(field, event.target.value)}
              errorMessage={errors[field.name]}
              helperText={field.helperText}
            />
          )}

          {/* DROPDOWN FIELD */}

          {field.type === "select" && (
            <CustomSelectField
              id={field.name}
              label={field.title}
              required={field.isRequired}
              disabled={field.disabled}
              value={formData[field.name] ?? ""}
              options={field.options ?? []}
              onChange={(event) => handleChange(field.name, event.target.value)}

              onBlur={() => handleBlur(field, formData[field.name] ?? "")}
              errorMessage={errors[field.name]}
              helperText={field.helperText}
            />
          )}
        </Box>
      ))}

      {/* FORM BUTTONS */}

      <Stack direction="row" spacing={2}>
        <CustomButton variant="outlined" type="button" onClick={handleReset}>
          {config.resetLabel ?? "Reset"}
        </CustomButton>

        <CustomButton variant="contained" color="primary" type="submit">
          {config.submitLabel ?? "Submit"}
        </CustomButton>
      </Stack>
    </Box>
  );
}

import { useState } from "react";
import type { FormEvent } from "react";

import { Box, Stack } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";

import SectionText from "../../atoms/SectionText/SectionText";
import BodyText from "../../atoms/BodyText/BodyText";
import CustomButton from "../../atoms/CustomButton/CustomButton";
import ProfileInputField from "../../molecules/ProfileInputField/ProfileInputField";
import SaveConfirmationDialog from "../../molecules/SaveConfirmationDialog/SaveConfirmationDialog";

export type ProfileFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  mobilePhone: string;
};

type EditorFormBuilderProps = {
  defaultValues: ProfileFormValues;
  onCancel?: () => void;
  onSave?: (values: ProfileFormValues) => void;
};

type FormErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
};

export default function EditorFormBuilder({
  defaultValues,
  onCancel,
  onSave,
}: EditorFormBuilderProps) {
  // Store editable form values
  const [formData, setFormData] = useState<ProfileFormValues>(defaultValues);

  // Store validation errors
  const [errors, setErrors] = useState<FormErrors>({});

  // Confirmation dialog state
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Update selected input field
  const handleChange = (field: keyof ProfileFormValues, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (field !== "mobilePhone") {
      setErrors((previous) => ({
        ...previous,
        [field]: undefined,
      }));
    }
  };

  // Validate form fields
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const namePattern = /^[\p{L} ]+$/u;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // First name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (!namePattern.test(formData.firstName.trim())) {
      newErrors.firstName = "First name must contain only letters";
    }

    // Last name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (!namePattern.test(formData.lastName.trim())) {
      newErrors.lastName = "Last name must contain only letters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit only valid form data
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (validateForm()) {
      setIsDialogOpen(true);
    }
  };

  const handleConfirmSave = () => {
    const updatedData: ProfileFormValues = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
    };

    onSave?.(updatedData);
    setIsDialogOpen(false);
  };

  const handleCancel = () => {
    // Restore the last saved values
    setFormData({ ...defaultValues });

    // Clear validation errors
    setErrors({});

    // Close the confirmation dialog if open
    setIsDialogOpen(false);

    // Notify the parent
    onCancel?.();
  };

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
        maxWidth: 900,
      }}
    >
      {/* Heading */}
      <Box>
        <SectionText>Edit profile</SectionText>
        <BodyText>Update your details.</BodyText>
      </Box>

      {/* First row */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        {/* First Name */}
        <ProfileInputField
          id="first-name"
          label="First name"
          value={formData.firstName}
          onChange={(event) => handleChange("firstName", event.target.value)}
          icon={<PersonOutlineIcon />}
          errorMessage={errors.firstName}
        />

        {/* Last Name */}
        <ProfileInputField
          id="last-name"
          label="Last name"
          value={formData.lastName}
          onChange={(event) => handleChange("lastName", event.target.value)}
          icon={<PersonOutlineIcon />}
          errorMessage={errors.lastName}
        />

        {/* Email */}
        <ProfileInputField
          id="email"
          label="Email"
          value={formData.email}
          onChange={(event) => handleChange("email", event.target.value)}
          icon={<PersonOutlineIcon />}
          errorMessage={errors.email}
        />
      </Stack>

      {/* Mobile Phone */}
      <ProfileInputField
        id="mobile-phone"
        label="Mobile phone"
        value={formData.mobilePhone}
        disabled
        helperText="Phone changes are not supported"
      />

      {/* Buttons */}
      <Stack direction="row" spacing={2}>
        <CustomButton variant="tertiary" type="button" onClick={handleCancel}>
          Cancel
        </CustomButton>

        <CustomButton variant="contained" color="primary" type="submit">
          Save changes
        </CustomButton>
      </Stack>

      <SaveConfirmationDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmSave}
      />
    </Box>
  );
}

import { Box, Stack } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";

import SectionText from "../../atoms/sectiontext/sectiontext";
import BodyText from "../../atoms/bodytext/bodytext";
import CustomButton from "../../atoms/button/custombutton";
import ProfileInputField from "../../molecules/profileinputfield/profileinputfield";

type ProfileFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  mobilePhone: string;
};

type FormBuilderProps = {
  defaultValues: ProfileFormValues;
  onCancel?: () => void;
  onSave?: (values: ProfileFormValues) => void;
};

export default function FormBuilder({
  defaultValues,
  onCancel,
  onSave,
}: FormBuilderProps) {
  return (
    <Box
      component="form"
      onSubmit={(event) => {
        event.preventDefault();
        onSave?.(defaultValues);
      }}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        maxWidth: 900,
      }}
    >
      {/* Heading */}
      <Box>
        <SectionText>Edit profile</SectionText>
        <BodyText>Update your details.</BodyText>
      </Box>

      {/* First row */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
      >
        <ProfileInputField
          id="first-name"
          label="First name"
          defaultValue={defaultValues.firstName}
          icon={<PersonOutlineIcon />}
        />

        <ProfileInputField
          id="last-name"
          label="Last name"
          defaultValue={defaultValues.lastName}
          icon={<PersonOutlineIcon />}
        />

        <ProfileInputField
          id="email"
          label="Email"
          defaultValue={defaultValues.email}
          icon={<PersonOutlineIcon />}
        />
      </Stack>

      {/* Mobile phone */}
      <ProfileInputField
        id="mobile-phone"
        label="Mobile phone"
        defaultValue={defaultValues.mobilePhone}
        disabled
        helperText="Phone changes are not supported"
      />

      {/* Buttons */}
      <Stack direction="row" spacing={2}>
        <CustomButton
          variant="tertiary"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </CustomButton>

        <CustomButton
          variant="contained"
          color="primary"
          type="submit"
        >
          Save changes
        </CustomButton>
      </Stack>
    </Box>
  );
}
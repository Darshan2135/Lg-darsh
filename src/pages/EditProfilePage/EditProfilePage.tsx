import { Box } from "@mui/material";
import SuccessToast from "../../components/molecules/SuccessToast/SuccessToast";

import ProfileTemplate from "../../components/templates/EditorProfileTemplate/EditorProfileTemplate";
import EditorFormBuilder from "../../components/organisms/EditorFormBuilder/EditorFormBuilder";

import type { ProfileFormValues } from "../../components/organisms/EditorFormBuilder/EditorFormBuilder";

type EditProfilePageProps = {
  profileData: ProfileFormValues;
  showSuccess: boolean;
  onSave?: (values: ProfileFormValues) => void;
  onCancel?: () => void;
  onDismissSuccess?: () => void;
};

export default function EditProfilePage({
  profileData,
  showSuccess,
  onSave,
  onCancel,
  onDismissSuccess,
}: EditProfilePageProps) {
  return (
    <ProfileTemplate>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
        }}
      >
        <EditorFormBuilder defaultValues={profileData} onSave={onSave} onCancel={onCancel} />

        {showSuccess && (
          <SuccessToast
            open={showSuccess}
            message="Saved successfully"
            onClose={onDismissSuccess ?? (() => {})}
          />
        )}
      </Box>
    </ProfileTemplate>
  );
}

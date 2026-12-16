import { Box, Dialog, IconButton, Typography } from "@mui/material";

import CustomButton from "../../atoms/CustomButton/CustomButton";
import { saveConfirmationDialogStyles } from "../../../themes/theme/components/saveConfirmationDialog";

import closeIcon from "../../../assets/images/Icon _ close.svg";

type SaveConfirmationDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function SaveConfirmationDialog({
  open,
  onClose,
  onConfirm,
}: SaveConfirmationDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="save-confirmation-title"
      aria-describedby="save-confirmation-description"
      slotProps={{
        paper: {
          sx: saveConfirmationDialogStyles.paper,
        },

        backdrop: {
          sx: saveConfirmationDialogStyles.backdrop,
        },
      }}
    >
      {/* Dialog Content */}
      <Box sx={saveConfirmationDialogStyles.content}>
        {/* Header */}
        <Box sx={saveConfirmationDialogStyles.header}>
          <Typography id="save-confirmation-title" sx={saveConfirmationDialogStyles.title}>
            Save changes?
          </Typography>

          <IconButton
            onClick={onClose}
            aria-label="Close confirmation dialog"
            sx={saveConfirmationDialogStyles.closeButton}
          >
            <Box
              component="img"
              src={closeIcon}
              alt=""
              sx={saveConfirmationDialogStyles.closeIcon}
            />
          </IconButton>
        </Box>

        {/* Description */}
        <Typography
          id="save-confirmation-description"
          sx={saveConfirmationDialogStyles.description}
        >
          Your profile details will be updated.
        </Typography>

        {/* Action Buttons */}
        <Box sx={saveConfirmationDialogStyles.actions}>
          <CustomButton
            variant="outlined"
            type="button"
            onClick={onClose}
            sx={saveConfirmationDialogStyles.cancelButton}
          >
            Cancel
          </CustomButton>

          <CustomButton
            variant="contained"
            color="primary"
            type="button"
            onClick={onConfirm}
            sx={saveConfirmationDialogStyles.saveButton}
          >
            Save
          </CustomButton>
        </Box>
      </Box>
    </Dialog>
  );
}

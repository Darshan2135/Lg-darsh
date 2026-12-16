import { Box, IconButton, Typography } from "@mui/material";
import { successToastStyles } from "../../../themes/theme/components/successToast";
import { useEffect } from "react";

import successIcon from "../../../assets/images/Icon _ success.svg";
import closeIcon from "../../../assets/images/Icon _ close.svg";

type SuccessToastProps = {
  open: boolean;
  message?: string;
  onClose: () => void;
};

export default function SuccessToast({
  open,
  message = "Saved successfully",
  onClose,
}: SuccessToastProps) {
  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      onClose();
    }, 2000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  return (
    <Box role="status" aria-live="polite" sx={successToastStyles.toast}>
      {/* Success Icon */}
      <Box component="img" src={successIcon} alt="" sx={successToastStyles.icon} />

      {/* Message */}
      <Typography sx={successToastStyles.message}>{message}</Typography>

      {/* Close Icon */}
      <IconButton
        onClick={onClose}
        aria-label="Dismiss notification"
        sx={successToastStyles.closeButton}
      >
        <Box component="img" src={closeIcon} alt="" sx={successToastStyles.closeIcon} />
      </IconButton>
    </Box>
  );
}

import { Box, Typography } from "@mui/material";
import type { TypographyProps } from "@mui/material/Typography";

import errorIcon from "../../../assets/images/Icon _ error.svg";

type InputHelperProps = TypographyProps & {
  error?: boolean;
};

export default function InputHelper({ error = false, children, sx, ...props }: InputHelperProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
      }}
    >
      {error && (
        <Box
          component="img"
          src={errorIcon}
          alt=""
          sx={{
            width: "14px",
            height: "14px",
            flexShrink: 0,
          }}
        />
      )}

      <Typography
        {...props}
        variant="caption"
        component="span"
        role={error ? "alert" : undefined}
        sx={{
          fontFamily: '"Proza Libre", sans-serif',
          fontSize: "12px",
          fontWeight: 400,
          lineHeight: 1.45,
          color: error ? "#E03939" : "#6B5A85",
          ...sx,
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}

import type { Components, Theme } from "@mui/material/styles";

export const iconButtonOverrides: Components<Theme>["MuiIconButton"] = {
  styleOverrides: {
    root: {
      width: 40,
      height: 40,
      backgroundColor: "#F8F3FF",
      "&:hover": {
        backgroundColor: "#ECE2FB",
      },
    },
  },
};

export const badgeOverrides: Components<Theme>["MuiBadge"] = {
  styleOverrides: {
    badge: {
      backgroundColor: "#F2863D",
      color: "#FFFFFF",
      fontSize: "10px",
      minWidth: 16,
      height: 16,
    },
  },
};

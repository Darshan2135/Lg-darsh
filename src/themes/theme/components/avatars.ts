import type { Components, Theme } from "@mui/material/styles";

export const avatarOverrides: Components<Theme>["MuiAvatar"] = {
  styleOverrides: {
    root: {
      width: 28,
      height: 28,
      backgroundColor: "#A650EB",
      color: "#FFFFFF",
      fontFamily: '"Proza Libre", sans-serif',
      fontSize: "11px",
      fontWeight: 600,
    },
  },
};

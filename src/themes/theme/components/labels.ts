import type { Components, Theme } from "@mui/material/styles";

export const labelOverrides: Components<Theme>["MuiInputLabel"] = {
  styleOverrides: {
    root: {
      fontFamily: '"Proza Libre", sans-serif',
      fontSize: "13px",
      fontWeight: 600,
      lineHeight: 1.45,
      minHeight: "19px",
      color: "#240D3F",
      position: "static",
      transform: "none",
      "&.Mui-focused": {
        color: "#240D3F",
      },
    },
  },
};

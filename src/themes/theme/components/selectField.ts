import type { CSSProperties } from "react";
import type { ThemeOptions } from "@mui/material/styles";

export const customSelectStyles: {
  icon: CSSProperties;
} = {
  icon: {
    position: "absolute",
    right: "14px",
    left: "auto",
    width: "18px",
    height: "18px",
    pointerEvents: "none",
  },
};

export const customSelectFieldStyles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
    width: "280px",
    maxWidth: "100%",
  },
};

export const selectFields: ThemeOptions["components"] = {
  MuiSelect: {
    styleOverrides: {
      root: {
        width: "280px",
        height: "51px",
        borderRadius: "10px",
        backgroundColor: "#E0C2F8BF",

        fontFamily: '"Proza Libre", sans-serif',
        fontSize: "16px",
        fontWeight: 400,
        lineHeight: 1.45,
        color: "#371B4E",

        "& .MuiSelect-select": {
          padding: "0px 14px 0px 44px !important",
          display: "flex",
          alignItems: "center",
          height: "51px",
          boxSizing: "border-box",
        },

        "& .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },

        "&:hover .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },

        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: "2px solid #A650EB",
        },

        "& .MuiSelect-icon": {
          left: "14px",
          right: "auto",
          width: "18px",
          height: "18px",
        },
      },
    },
  },
};

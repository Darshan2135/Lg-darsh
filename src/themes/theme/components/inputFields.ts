import type { Components, Theme } from "@mui/material/styles";
import { messageTextareaStyles } from "./textareas";

export const inputFieldOverrides: Components<Theme>["MuiOutlinedInput"] = {
  styleOverrides: {
    root: {
      width: "280px",
      height: "51px",
      borderRadius: "10px",
      backgroundColor: "#E0C2F8BF",
      "& .MuiOutlinedInput-notchedOutline": {
        border: "none",
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        border: "none",
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        border: "2px solid #A650EB",
      },
      "&.Mui-disabled": {
        opacity: 0.6,
      },
      "&.message-textarea": messageTextareaStyles,
      // ==========================================
      // ERROR INPUT STATE
      // ==========================================

      "&.Mui-error": {
        backgroundColor: "#FF404017",

        "& .MuiOutlinedInput-notchedOutline": {
          border: "2px solid #FE6060",
        },

        "&:hover .MuiOutlinedInput-notchedOutline": {
          border: "2px solid #FE6060",
        },

        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: "2px solid #FE6060",
        },
      },
    },
    input: {
      padding: "0px 14px",
      height: "100%",
      boxSizing: "border-box",
      fontFamily: '"Proza Libre", sans-serif',
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: 1.45,
    },
  },
};

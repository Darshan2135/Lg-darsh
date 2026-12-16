import type { ThemeOptions } from "@mui/material/styles";

export const typography: ThemeOptions["typography"] = {
  fontFamily: '"Proza Libre", sans-serif',

  // Display
  h1: {
    fontFamily: '"Zilla Slab", serif',
    fontSize: "48px",
    fontWeight: 700,
    fontStyle: "normal",
    lineHeight: 1.45,
    letterSpacing: "0px",
    color: "#240D3F",
    textAlign: "left",
  },

  // Section Heading
  h2: {
    fontFamily: '"Zilla Slab", serif',
    fontSize: "28px",
    fontWeight: 700,
    fontStyle: "normal",
    lineHeight: 1.45,
    letterSpacing: "0px",
    color: "#240D3F",
    textAlign: "left",
  },

  // Body
  body1: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "16px",
    fontWeight: 400,
    fontStyle: "normal",
    lineHeight: 1.45,
    letterSpacing: "0px",
    color: "#240D3F",
    textAlign: "left",
  },

  // Label
  subtitle2: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "14px",
    fontWeight: 600,
    fontStyle: "normal",
    lineHeight: 1.45,
    letterSpacing: "0px",
    textAlign: "left",
    color: " #240d3fFF",
  },
  //helper
  caption: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "12px",
    fontWeight: 400,
    fontStyle: "normal",
    lineHeight: 1.45,
    letterSpacing: "0px",
    color: "#6B5A85",
  },
};

import type { DesignTokens } from "./tokens";

declare module "@mui/material/styles" {
  interface Palette {
    designTokens: DesignTokens;
  }

  interface PaletteOptions {
    designTokens?: DesignTokens;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    tertiary: true;
    aqua: true;
  }
}

export {};

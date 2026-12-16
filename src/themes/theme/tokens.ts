export type DesignTokens = {
  primary: Record<string, string>;
  secondary: Record<string, string>;
  semantic: Record<string, string>;
  spacing: Record<string, string>;
  radius: Record<string, string>;
  elevation: Record<string, string>;
};

export const designTokens: DesignTokens = {
  primary: {
    purpleHue: "#A650EB",
    purpleShade: "#240D3F",
    purpleTint: "#F8F3FF",
    aquaHue: "#00D8C1",
    aquaShade: "#0D3F38",
    aquaTint: "#F5FFFF",
    ink: "#333131",
  },
  secondary: {
    cream: "#FFF7F3",
    amber: "#FFB92E",
    orange: "#F2863D",
    blue: "#132EA0",
    navy: "#0D1B3F",
    white: "#FFFFFF",
  },
  semantic: {
    success: "#0D3F38",
    successTint: "#E6FAF6",
    warning: "#FFB92E",
    warningTint: "#FFF4DC",
    error: "#E03939",
    errorTint: "#FDECEC",
    info: "#132EA0",
    infoTint: "#E8ECFB",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
  },
  radius: {
    sm: "4px",
    md: "8px",
    lg: "16px",
    xl: "24px",
    box: "12px",
  },
  elevation: {
    none: "none",
    raised: "0px 2px 8px 0px #240D3F1F",
    overlay: "0px 8px 24px 0px #240D3F33",
  },
};

export const buttonColors = {
  primary: "#A650EB",
  primaryHover: "#B970EF",
  primaryActive: "#8F35DE",
  secondary: "#240D3F",
  secondaryHover: "#0D1B3F",
  secondaryActive: "#000000",
  aqua: "#00D8C1",
  aquaHover: "#33E3CF",
  aquaText: "#0D3F38",
  outlinedHover: "#F8F3FF",
  outlinedActive: "#ECE2FB",
  tertiaryActive: "#00A896",
  disabledBackground: "#E9E4F0",
  disabledText: "#9B8FB0",
  disabledBorder: "#D6CDE6",
  focus: "#00D8C1",
  white: "#FFFFFF",
};

const buttonShadow = "0px 4px 12px 0px #240D3F33";

const commonButtonStyles = {
  height: "44px",
  minHeight: "44px",
  minWidth: 0,
  borderRadius: "22px",
  padding: "0px 24px",
  gap: "8px",
  fontFamily: '"Proza Libre", sans-serif',
  fontSize: "15px",
  fontWeight: 600,
  lineHeight: 1.45,
  letterSpacing: 0,
  textTransform: "none" as const,
  boxShadow: "none",
  "&:focus-visible": {
    outline: `3px solid ${buttonColors.focus}`,
    outlineOffset: "0px",
  },
  "&.Mui-disabled": {
    backgroundColor: buttonColors.disabledBackground,
    color: buttonColors.disabledText,
    boxShadow: "none",
  },
  "&.MuiButton-loading": {
    opacity: 1,
  },
  "& .MuiButton-loadingIndicator": {
    color: "currentColor",
  },
  "& .MuiCircularProgress-root": {
    width: "20px !important",
    height: "20px !important",
  },
  "& .MuiButton-startIcon": {
    marginLeft: 0,
    marginRight: 0,
  },
  "& .MuiButton-startIcon svg": {
    width: "20px",
    height: "20px",
  },
};

export const buttonOverrides = {
  defaultProps: {
    variant: "contained" as const,
    color: "primary" as const,
  },
  styleOverrides: {
    root: commonButtonStyles,
  },
  variants: [
    {
      props: {
        variant: "contained" as const,
        color: "primary" as const,
      },
      style: {
        backgroundColor: buttonColors.primary,
        color: buttonColors.white,
        "&:hover": {
          backgroundColor: buttonColors.primaryHover,
          boxShadow: buttonShadow,
        },
        "&:active": {
          backgroundColor: buttonColors.primaryActive,
        },
        "&:focus-visible": {
          backgroundColor: buttonColors.primary,
        },
        "&.Mui-disabled": {
          backgroundColor: buttonColors.disabledBackground,
          color: buttonColors.disabledText,
        },
        "&.MuiButton-loading": {
          backgroundColor: buttonColors.primary,
          color: buttonColors.white,
        },
      },
    },
    {
      props: {
        variant: "contained" as const,
        color: "secondary" as const,
      },
      style: {
        backgroundColor: buttonColors.secondary,
        color: buttonColors.white,
        "&:hover": {
          backgroundColor: buttonColors.secondaryHover,
          boxShadow: buttonShadow,
        },
        "&:active": {
          backgroundColor: buttonColors.secondaryActive,
        },
        "&:focus-visible": {
          backgroundColor: buttonColors.secondary,
        },
        "&.Mui-disabled": {
          backgroundColor: buttonColors.disabledBackground,
          color: buttonColors.disabledText,
        },
        "&.MuiButton-loading": {
          backgroundColor: buttonColors.secondary,
          color: buttonColors.white,
        },
      },
    },
    {
      props: {
        variant: "outlined" as const,
      },
      style: {
        backgroundColor: "transparent",
        color: buttonColors.secondary,
        border: `2px solid ${buttonColors.primary}`,
        "&:hover": {
          backgroundColor: buttonColors.outlinedHover,
          border: `2px solid ${buttonColors.primary}`,
          boxShadow: buttonShadow,
        },
        "&:active": {
          backgroundColor: buttonColors.outlinedActive,
        },
        "&:focus-visible": {
          border: `2px solid ${buttonColors.primary}`,
        },
        "&.Mui-disabled": {
          backgroundColor: "transparent",
          border: `2px solid ${buttonColors.disabledBorder}`,
          color: buttonColors.disabledText,
        },
        "&.MuiButton-loading": {
          backgroundColor: "transparent",
          color: buttonColors.secondary,
          border: `2px solid ${buttonColors.primary}`,
        },
      },
    },
    {
      props: {
        variant: "tertiary" as const,
      },
      style: {
        padding: "0px 4px",
        fontWeight: 700,
        gap: "8px",
        backgroundColor: "transparent",
        color: buttonColors.primary,
        "&:hover": {
          backgroundColor: "transparent",
          color: buttonColors.secondary,
          boxShadow: "none",
        },
        "&:active": {
          color: buttonColors.tertiaryActive,
        },
        "&:focus-visible": {
          color: buttonColors.primary,
        },
        "&.Mui-disabled": {
          backgroundColor: "transparent",
          color: buttonColors.disabledText,
        },
        "&.MuiButton-loading": {
          backgroundColor: "transparent",
          color: buttonColors.primary,
          "&.MuiButton-loadingPositionStart": {
            "& .MuiButton-loadingIndicator": {
              position: "static",
              transform: "none",
              marginRight: "8px",
            },
          },
        },
      },
    },
    {
      props: {
        variant: "aqua" as const,
      },
      style: {
        backgroundColor: buttonColors.aqua,
        color: buttonColors.aquaText,
        "&:hover": {
          backgroundColor: buttonColors.aquaHover,
          boxShadow: buttonShadow,
        },
        "&:active": {
          backgroundColor: buttonColors.aqua,
        },
        "&:focus-visible": {
          backgroundColor: buttonColors.aqua,
        },
        "&.Mui-disabled": {
          backgroundColor: buttonColors.disabledBackground,
          color: buttonColors.disabledText,
        },
        "&.MuiButton-loading": {
          backgroundColor: buttonColors.aqua,
          color: buttonColors.aquaText,
        },
      },
    },
  ],
};

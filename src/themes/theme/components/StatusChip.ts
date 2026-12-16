import type { Components, Theme } from "@mui/material/styles";

export const statusChipColors = {
  Active: {
    background: "#E6FAF6",
    text: "#0D3F38",
  },
  Pending: {
    background: "#FFF4DC",
    text: "#7A4B00",
  },
  Rejected: {
    background: "#FDECEC",
    text: "#E03939",
  },
};

export const statusChipOverrides: Components<Theme>["MuiChip"] = {
  styleOverrides: {
    root: {
      height: "22px",
      width: "fit-content",
      borderRadius: "12px",
      fontFamily: '"Proza Libre", sans-serif',
      fontSize: "11px",
      fontWeight: 700,
      lineHeight: 1.45,

      "&.status-chip--Active": {
        backgroundColor: statusChipColors.Active.background,
        color: statusChipColors.Active.text,
      },
      "&.status-chip--Pending": {
        backgroundColor: statusChipColors.Pending.background,
        color: statusChipColors.Pending.text,
      },
      "&.status-chip--Rejected": {
        backgroundColor: statusChipColors.Rejected.background,
        color: statusChipColors.Rejected.text,
      },
    },
    label: {
      padding: "3px 12px",
    },
  },
};

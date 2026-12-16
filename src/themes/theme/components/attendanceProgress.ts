import type { Components, Theme } from "@mui/material/styles";

export const attendanceProgressColors = {
  track: "#E6DCF5",
  bar: "#00D8C1",
  text: "#333131",
};

export const attendanceProgressContainerStyles = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

export const attendanceProgressOverrides: Components<Theme>["MuiLinearProgress"] = {
  styleOverrides: {
    root: {
      "&.attendance-progress__bar": {
        width: "92px",
        height: "8px",
        borderRadius: "4px",
        backgroundColor: attendanceProgressColors.track,
      },
      "&.attendance-progress__bar .MuiLinearProgress-bar": {
        backgroundColor: attendanceProgressColors.bar,
        borderRadius: "4px",
      },
    },
  },
};

export const attendanceProgressTypographyOverrides: Components<Theme>["MuiTypography"] = {
  styleOverrides: {
    root: {
      "&.attendance-progress__label": {
        fontFamily: '"Proza Libre", sans-serif',
        fontSize: "12px",
        fontWeight: 400,
        fontStyle: "normal",
        lineHeight: 1.45,
        color: attendanceProgressColors.text,
      },
    },
  },
};

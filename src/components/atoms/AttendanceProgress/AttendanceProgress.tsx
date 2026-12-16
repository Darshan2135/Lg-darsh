import { Box, LinearProgress, Typography } from "@mui/material";
import { attendanceProgressContainerStyles } from "../../../themes/theme";

type AttendanceProgressProps = {
  value: number;
};

export default function AttendanceProgress({ value }: AttendanceProgressProps) {
  // Keep attendance between 0 and 100
  const percentage = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;

  return (
    <Box sx={attendanceProgressContainerStyles}>
      <LinearProgress
        className="attendance-progress__bar"
        variant="determinate"
        value={percentage}
      />

      <Typography className="attendance-progress__label">{percentage}%</Typography>
    </Box>
  );
}

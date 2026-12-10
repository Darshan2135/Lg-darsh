import Typography from "@mui/material/Typography";
import type { TypographyProps } from "@mui/material/Typography";

export default function inputhelper(props: TypographyProps) {
  return (
    <Typography
      variant="caption"
      component="span"
      {...props}
    />
  );
}
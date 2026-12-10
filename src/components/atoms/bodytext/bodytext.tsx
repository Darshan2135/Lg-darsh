import Typography from "@mui/material/Typography";
import type { TypographyProps } from "@mui/material/Typography";

export default function bodytext(props: TypographyProps) {
  return (
    <Typography
      variant="body1"
      component="p"
      {...props}
    />
  );
}
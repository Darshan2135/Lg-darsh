import Typography from "@mui/material/Typography";
import type { TypographyProps } from "@mui/material/Typography";

export default function DisplayText(props: TypographyProps) {
  return <Typography variant="h1" component="h1" {...props} />;
}

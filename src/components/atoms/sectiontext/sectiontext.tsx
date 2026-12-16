import Typography from "@mui/material/Typography";
import type { TypographyProps } from "@mui/material/Typography";

export default function SectionText(props: TypographyProps) {
  return <Typography variant="h2" component="h2" {...props} />;
}

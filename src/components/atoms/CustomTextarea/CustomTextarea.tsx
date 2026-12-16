import TextField from "@mui/material/TextField";
import type { TextFieldProps } from "@mui/material/TextField";

export default function CustomTextarea(props: TextFieldProps) {
  return (
    <TextField
      {...props}
      multiline
      variant="outlined"
      slotProps={{
        input: {
          className: "message-textarea",
        },
        htmlInput: {
          maxLength: 500,
        },
      }}
    />
  );
}

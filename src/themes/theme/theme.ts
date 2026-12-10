import { createTheme } from "@mui/material/styles";
import { buttonOverrides } from "./components/buttons";
import { inputFieldOverrides } from "./components/inputFields";
import { labelOverrides } from "./components/labels";
import { palette } from "./palette";
import { shape, spacing } from "./spacing";
import { typography } from "./typography";

const theme = createTheme({
  palette,
  spacing,
  shape,
  typography,
  components: {
    MuiButton: buttonOverrides,
    MuiOutlinedInput: inputFieldOverrides,
    MuiInputLabel: labelOverrides,
  },
});

export default theme;
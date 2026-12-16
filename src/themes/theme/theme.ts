import { createTheme } from "@mui/material/styles";
import {
  attendanceProgressOverrides,
  attendanceProgressTypographyOverrides,
} from "./components/attendanceProgress";
import { avatarOverrides } from "./components/avatars";
import { buttonOverrides } from "./components/buttons";
import { inputFieldOverrides } from "./components/inputFields";
import { labelOverrides } from "./components/labels";
import { badgeOverrides, iconButtonOverrides } from "./components/notificationBell";
import { statusChipOverrides } from "./components/StatusChip";
import { selectFields } from "./components/selectField";
import { palette } from "./palette";
import { shape, spacing } from "./spacing";
import { typography } from "./typography";

const theme = createTheme({
  palette,
  spacing,
  shape,
  typography,
  components: {
    MuiAvatar: avatarOverrides,
    MuiBadge: badgeOverrides,
    MuiLinearProgress: attendanceProgressOverrides,
    MuiButton: buttonOverrides,
    MuiIconButton: iconButtonOverrides,
    MuiOutlinedInput: inputFieldOverrides,
    MuiInputLabel: labelOverrides,
    MuiSelect: selectFields?.MuiSelect,
    MuiChip: statusChipOverrides,
    MuiTypography: attendanceProgressTypographyOverrides,
  },
});

export default theme;

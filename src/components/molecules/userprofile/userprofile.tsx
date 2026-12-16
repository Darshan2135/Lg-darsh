import { useState } from "react";

import { Box, ButtonBase, Menu, MenuItem, Typography } from "@mui/material";

import type { MouseEvent } from "react";

import CustomAvatar from "../../atoms/CustomAvatar/CustomAvatar";
import chevronAsset from "../../../assets/images/Header/down.svg";
import { userProfileStyles } from "../../../themes/theme/components/userProfile";

type UserProfileProps = {
  initials: string;
  name: string;
};

export default function UserProfile({ initials, name }: UserProfileProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const isOpen = Boolean(anchorEl);

  const handleOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <ButtonBase
        onClick={handleOpen}
        aria-label={`${name} profile menu`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        sx={userProfileStyles.trigger}
      >
        <CustomAvatar initials={initials} />

        <Typography sx={userProfileStyles.name}>{name}</Typography>

        <Box component="img" src={chevronAsset} alt="" sx={userProfileStyles.chevron} />
      </ButtonBase>

      <Menu anchorEl={anchorEl} open={isOpen} onClose={handleClose}>
        <MenuItem onClick={handleClose}>{name}</MenuItem>
      </Menu>
    </>
  );
}

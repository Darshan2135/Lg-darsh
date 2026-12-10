import { useState } from "react";

import {
  Box,
  ButtonBase,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";

import type { MouseEvent } from "react";

import CustomAvatar from "../../atoms/avatar/customavatar";
import chevronAsset from "../../../assets/images/Header/down.svg";

type UserProfileProps = {
  initials: string;
  name: string;
};

export default function userprofile({
  initials,
  name,
}: UserProfileProps) {
  const [anchorEl, setAnchorEl] =
    useState<HTMLElement | null>(null);

  const isOpen = Boolean(anchorEl);

  const handleOpen = (
    event: MouseEvent<HTMLElement>
  ) => {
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
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          borderRadius: "24px",
          backgroundColor: "#F8F3FF",
          padding: "6px 10px",
        }}
      >
        <CustomAvatar initials={initials} />

        <Typography
          sx={{
            fontFamily: '"Proza Libre", sans-serif',
            fontSize: "12px",
            fontWeight: 600,
            color: "#240D3F",
          }}
        >
          {name}
        </Typography>

        <Box
          component="img"
          src={chevronAsset}
          alt=""
          sx={{
            width: 12,
            height: 12,
          }}
        />
      </ButtonBase>

      <Menu
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleClose}
      >
        <MenuItem onClick={handleClose}>
          {name}
        </MenuItem>
      </Menu>
    </>
  );
}
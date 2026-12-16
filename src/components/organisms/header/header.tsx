import { Box, ButtonBase } from "@mui/material";

import logo from "../../../assets/images/Header/launchgirls-logo.svg.svg";

import NotificationBell from "../../atoms/NotificationBell/NotificationBell";
import UserProfile from "../../molecules/UserProfile/UserProfile";
import { headerStyles } from "../../../themes/theme/components/header";

type HeaderProps = {
  userName?: string;
  initials?: string;
  notificationCount?: number;
  activePage?: string;
};

const navigationItems = ["Dashboard", "Reports", "Leaderboard", "Certificates"];

export default function Header({
  userName = "Asha K.",
  initials = "AK",
  notificationCount = 3,
  activePage = "None",
}: HeaderProps) {
  return (
    <Box component="header" sx={headerStyles.root}>
      {/* LOGO */}
      <Box component="img" src={logo} alt="Launch Girls" sx={headerStyles.logo} />

      {/* NAVIGATION */}
      <Box component="nav" aria-label="Main navigation" sx={headerStyles.navigation}>
        {navigationItems.map((item) => {
          const isActive = activePage === item;

          return (
            <ButtonBase
              key={item}
              aria-current={isActive ? "page" : undefined}
              sx={{
                ...headerStyles.navButton,
                border: isActive ? "2px solid #00D8C1" : "2px solid transparent",
                backgroundColor: isActive ? "#F5FFFF" : "transparent",
              }}
            >
              {item}
            </ButtonBase>
          );
        })}
      </Box>

      {/* NOTIFICATIONS + PROFILE */}
      <Box sx={headerStyles.actions}>
        <NotificationBell count={notificationCount} />

        <UserProfile initials={initials} name={userName} />
      </Box>
    </Box>
  );
}

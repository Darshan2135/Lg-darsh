import { Box, ButtonBase } from "@mui/material";

import logo from "../../../assets/images/Header/launchgirls-logo.svg.svg";

import NotificationBell from "../../atoms/notificationbell/notificationbell";
import UserProfile from "../../molecules/userprofile/userprofile";

type HeaderProps = {
  userName?: string;
  initials?: string;
  notificationCount?: number;
  activePage?: string;
};

const navigationItems = [
  "Dashboard",
  "Reports",
  "Leaderboard",
  "Certificates",
];

export default function header({
  userName = "Asha K.",
  initials = "AK",
  notificationCount = 3,
  activePage = "Dashboard",
}: HeaderProps) {
  return (
    <Box
      component="header"
      sx={{
        width: "100%",
        minHeight: "74.8px",
        backgroundColor: "#FFFFFF",
        border: "1px solid #E6DCF5",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        padding: "12px 24px",
        boxSizing: "border-box",
        gap: 2,
        flexWrap: { xs: "wrap", md: "nowrap" },
      }}
    >
      {/* LOGO */}
      <Box
        component="img"
        src={logo}
        alt="Launch Girls"
        sx={{
          width: "51.36px",
          height: "46.25px",
          flexShrink: 0,
        }}
      />

      {/* NAVIGATION */}
      <Box
        component="nav"
        aria-label="Main navigation"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginLeft: { xs: 0, md: "18px" },
          flexWrap: "wrap",
        }}
      >
        {navigationItems.map((item) => {
          const isActive = activePage === item;

          return (
            <ButtonBase
              key={item}
              aria-current={isActive ? "page" : undefined}
              sx={{
                padding: "8px 14px",
                borderRadius: "22px",

                fontFamily: '"Proza Libre", sans-serif',
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.5px",
                color: "#240D3F",

                border: isActive
                  ? "2px solid #00D8C1"
                  : "2px solid transparent",

                backgroundColor: isActive
                  ? "#F5FFFF"
                  : "transparent",

                "&:hover": {
                  backgroundColor: "#F8F3FF",
                },
              }}
            >
              {item}
            </ButtonBase>
          );
        })}
      </Box>

      {/* NOTIFICATIONS + PROFILE */}
      <Box
        sx={{
          marginLeft: "auto",
          display: "flex",
          alignItems: "center",
          gap: "32px",
        }}
      >
        <NotificationBell count={notificationCount} />

        <UserProfile
          initials={initials}
          name={userName}
        />
      </Box>
    </Box>
  );
}
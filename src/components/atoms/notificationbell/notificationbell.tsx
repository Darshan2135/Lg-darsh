import { Badge, IconButton } from "@mui/material";
import bellAsset from "../../../assets/images/Header/bell..svg";
type NotificationBellProps = {
  count?: number;
  onClick?: () => void;
};

export default function notificationbell({
  count = 0,
  onClick,
}: NotificationBellProps) {
  return (
    <IconButton
      onClick={onClick}
      aria-label={`${count} notifications`}
      sx={{
        width: 40,
        height: 40,
        backgroundColor: "#F8F3FF",

        "&:hover": {
          backgroundColor: "#ECE2FB",
        },
      }}
    >
      <Badge
        badgeContent={count}
        max={99}
        overlap="circular"
        sx={{
          "& .MuiBadge-badge": {
            backgroundColor: "#F2863D",
            color: "#FFFFFF",
            fontSize: "10px",
            minWidth: 16,
            height: 16,
          },
        }}
      >
        <img
          src={bellAsset}
          alt=""
          width={20}
          height={20}
        />
      </Badge>
    </IconButton>
  );
}
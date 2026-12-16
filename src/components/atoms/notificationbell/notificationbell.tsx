import { Badge, IconButton } from "@mui/material";
import bellAsset from "../../../assets/images/Header/bell..svg";
type NotificationBellProps = {
  count?: number;
  onClick?: () => void;
};

export default function NotificationBell({ count = 0, onClick }: NotificationBellProps) {
  return (
    <IconButton onClick={onClick} aria-label={`${count} notifications`}>
      <Badge badgeContent={count} max={99} overlap="circular">
        <img src={bellAsset} alt="" width={20} height={20} />
      </Badge>
    </IconButton>
  );
}

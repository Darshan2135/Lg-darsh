import Avatar from "@mui/material/Avatar";
import type { AvatarProps } from "@mui/material/Avatar";

type CustomAvatarProps = AvatarProps & {
  initials: string;
};

export default function CustomAvatar({ initials, sx, ...props }: CustomAvatarProps) {
  return (
    <Avatar {...props} sx={sx}>
      {initials}
    </Avatar>
  );
}

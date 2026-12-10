import Avatar from "@mui/material/Avatar";
import type { AvatarProps } from "@mui/material/Avatar";

type CustomAvatarProps = AvatarProps & {
  initials: string;
};

export default function customavatar({
  initials,
  sx,
  ...props
}: CustomAvatarProps) {
  return (
    <Avatar
      {...props}
      sx={{
        width: 28,
        height: 28,
        backgroundColor: "#A650EB",
        color: "#FFFFFF",
        fontFamily: '"Proza Libre", sans-serif',
        fontSize: "11px",
        fontWeight: 600,
        ...sx,
      }}
    >
      {initials}
    </Avatar>
  );
}
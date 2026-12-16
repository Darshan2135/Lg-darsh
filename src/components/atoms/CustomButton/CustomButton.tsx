import Button from "@mui/material/Button";
import type { ButtonProps } from "@mui/material/Button";

export type CustomButtonProps = Omit<ButtonProps, "variant"> & {
  variant?: "text" | "outlined" | "contained" | "tertiary" | "aqua";
};

export default function CustomButton(props: CustomButtonProps) {
  return <Button {...props} variant={props.variant as ButtonProps["variant"]} />;
}

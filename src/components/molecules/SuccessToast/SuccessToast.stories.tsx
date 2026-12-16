import type { Meta, StoryObj } from "@storybook/react";

import SuccessToast from "./SuccessToast";

const meta = {
  title: "Components/Molecules/SuccessToast",
  component: SuccessToast,
  tags: ["autodocs"],

  args: {
    open: true,
    message: "Saved successfully",
    onClose: () => {},
  },
} satisfies Meta<typeof SuccessToast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

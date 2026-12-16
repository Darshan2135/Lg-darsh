import type { Meta, StoryObj } from "@storybook/react";
import CustomAvatar from "./CustomAvatar";

const meta = {
  title: "Components/Atoms/Avatar",
  component: CustomAvatar,
  tags: ["autodocs"],

  args: {
    initials: "AK",
  },
} satisfies Meta<typeof CustomAvatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AnotherUser: Story = {
  args: {
    initials: "SG",
  },
};

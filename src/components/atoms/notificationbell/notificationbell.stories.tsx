import type { Meta, StoryObj } from "@storybook/react";
import NotificationBell from "./NotificationBell";

const meta = {
  title: "Components/Atoms/NotificationBell",
  component: NotificationBell,
  tags: ["autodocs"],

  args: {
    count: 3,
  },

  argTypes: {
    count: {
      control: {
        type: "number",
        min: 0,
      },
    },
  },
} satisfies Meta<typeof NotificationBell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoNotifications: Story = {
  args: {
    count: 0,
  },
};

export const MultipleNotifications: Story = {
  args: {
    count: 15,
  },
};

export const MaximumNotifications: Story = {
  args: {
    count: 100,
  },
};

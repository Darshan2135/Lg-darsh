import type { Meta, StoryObj } from "@storybook/react";

import StatusChip from "./StatusChip";

const meta = {
  title: "Components/Atoms/StatusChip",
  component: StatusChip,
  tags: ["autodocs"],

  args: {
    status: "Active",
  },

  argTypes: {
    status: {
      control: "select",
      options: ["Active", "Pending", "Rejected"],
    },
  },
} satisfies Meta<typeof StatusChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Active: Story = {
  args: {
    status: "Active",
  },
};

export const Pending: Story = {
  args: {
    status: "Pending",
  },
};

export const Rejected: Story = {
  args: {
    status: "Rejected",
  },
};

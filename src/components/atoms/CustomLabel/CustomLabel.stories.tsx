import type { Meta, StoryObj } from "@storybook/react";
import CustomLabel from "./CustomLabel";

const meta = {
  title: "Components/Atoms/Label",
  component: CustomLabel,
  tags: ["autodocs"],

  args: {
    children: "Subject",
  },

  argTypes: {
    children: {
      control: "text",
    },

    required: {
      control: "boolean",
    },

    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof CustomLabel>;

export default meta;

type Story = StoryObj<typeof meta>;

// Subject label
export const Subject: Story = {
  args: {
    children: "Subject",
  },
};

// Message label
export const Message: Story = {
  args: {
    children: "Message",
  },
};

// Required label
export const Required: Story = {
  args: {
    children: "Subject",
    required: true,
  },
};

// Disabled label
export const Disabled: Story = {
  args: {
    children: "Subject",
    disabled: true,
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import CustomTextarea from "./CustomTextarea";

const meta = {
  title: "Components/Atoms/Textarea",
  component: CustomTextarea,
  tags: ["autodocs"],

  args: {
    placeholder: "Enter your message",
    disabled: false,
    required: false,
  },

  argTypes: {
    placeholder: {
      control: "text",
    },

    disabled: {
      control: "boolean",
    },

    required: {
      control: "boolean",
    },

    value: {
      control: "text",
    },
  },
} satisfies Meta<typeof CustomTextarea>;

export default meta;

type Story = StoryObj<typeof meta>;

// Default textarea
export const Default: Story = {
  args: {
    placeholder: "Enter your message",
  },
};

// Textarea with content
export const WithText: Story = {
  args: {
    defaultValue: "I would like to know more about Launch Girls.",
  },
};

// Disabled textarea
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// Required textarea
export const Required: Story = {
  args: {
    required: true,
  },
};

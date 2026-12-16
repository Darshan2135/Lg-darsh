import type { Meta, StoryObj } from "@storybook/react";

import DisplayText from "./DisplayText";

const meta = {
  title: "Components/Atoms/DisplayText",
  component: DisplayText,
  tags: ["autodocs"],

  args: {
    children: "Edit profile",
  },

  argTypes: {
    children: {
      control: "text",
    },

    color: {
      control: "text",
    },
  },
} satisfies Meta<typeof DisplayText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Edit profile",
  },
};

export const AnotherHeading: Story = {
  args: {
    children: "Personal Information",
  },
};

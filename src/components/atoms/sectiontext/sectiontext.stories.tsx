import type { Meta, StoryObj } from "@storybook/react";

import SectionText from "./SectionText";

const meta = {
  title: "Components/Atoms/SectionText",
  component: SectionText,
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
} satisfies Meta<typeof SectionText>;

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

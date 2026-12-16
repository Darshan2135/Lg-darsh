import type { Meta, StoryObj } from "@storybook/react";
import InputHelper from "./InputHelper";

const meta = {
  title: "Components/Atoms/InputHelper",
  component: InputHelper,
  tags: ["autodocs"],

  args: {
    children: "Phone changes are not supported",
  },

  argTypes: {
    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof InputHelper>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Phone changes are not supported",
  },
};

export const AnotherMessage: Story = {
  args: {
    children: "Please enter a valid email address.",
  },
};

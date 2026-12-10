import type { Meta, StoryObj } from "@storybook/react";
import BodyText from "./bodytext";

const meta = {
  title: "Components/Atoms/BodyText",
  component: BodyText,
  tags: ["autodocs"],

  args: {
    children: "Update your details.",
  },

  argTypes: {
    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof BodyText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Update your details.",
  },
};

export const Description: Story = {
  args: {
    children:
      "Body 16 / Proza Libre Regular. Clear, plain language for every user.",
  },
};
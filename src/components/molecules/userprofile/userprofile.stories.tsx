import type { Meta, StoryObj } from "@storybook/react";
import UserProfile from "./UserProfile";

const meta = {
  title: "Components/Molecules/UserProfile",
  component: UserProfile,
  tags: ["autodocs"],

  args: {
    initials: "AK",
    name: "Asha K.",
  },

  argTypes: {
    initials: {
      control: "text",
    },

    name: {
      control: "text",
    },
  },
} satisfies Meta<typeof UserProfile>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AnotherUser: Story = {
  args: {
    initials: "SG",
    name: "Spandan G.",
  },
};

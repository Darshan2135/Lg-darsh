import type { Meta, StoryObj } from "@storybook/react";
import Header from "./header";

const meta = {
  title: "Components/Organisms/Header",
  component: Header,
  tags: ["autodocs"],

  parameters: {
    layout: "fullscreen",
  },

  args: {
    userName: "Asha K.",
    initials: "AK",
    notificationCount: 3,
    activePage: "Dashboard",
  },

  argTypes: {
    userName: {
      control: "text",
    },

    initials: {
      control: "text",
    },

    notificationCount: {
      control: {
        type: "number",
        min: 0,
      },
    },

    activePage: {
    control: "select",
    options: [
        "Dashboard",
        "Reports",
        "Leaderboard",
        "Certificates",
     ],
  },
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ReportsActive: Story = {
  args: {
    activePage: "Reports",
  },
};

export const AnotherUser: Story = {
  args: {
    userName: "Spandan G.",
    initials: "SG",
    notificationCount: 5,
  },
};
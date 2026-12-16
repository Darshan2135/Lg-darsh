import type { Meta, StoryObj } from "@storybook/react";
import Header from "./Header";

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
    activePage: "None",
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
      options: ["None", "Dashboard", "Reports", "Leaderboard", "Certificates"],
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
    userName: "Darshan",
    initials: "DS",
    notificationCount: 5,
  },
};

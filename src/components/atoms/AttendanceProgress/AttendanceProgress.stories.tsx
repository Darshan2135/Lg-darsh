import type { Meta, StoryObj } from "@storybook/react";

import AttendanceProgress from "./AttendanceProgress";

const meta = {
  title: "Components/Atoms/AttendanceProgress",
  component: AttendanceProgress,
  tags: ["autodocs"],

  args: {
    value: 92,
  },

  argTypes: {
    value: {
      control: {
        type: "range",
        min: 0,
        max: 100,
        step: 1,
      },
    },
  },
} satisfies Meta<typeof AttendanceProgress>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HighAttendance: Story = {
  args: {
    value: 92,
  },
};

export const MediumAttendance: Story = {
  args: {
    value: 64,
  },
};

export const LowAttendance: Story = {
  args: {
    value: 31,
  },
};

export const NoAttendance: Story = {
  args: {
    value: 0,
  },
};

export const FullAttendance: Story = {
  args: {
    value: 100,
  },
};

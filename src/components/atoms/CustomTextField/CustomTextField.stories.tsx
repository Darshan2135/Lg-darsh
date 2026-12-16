import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import CustomTextField from "./CustomTextField";

const meta = {
  title: "Components/Atoms/CustomTextField",
  component: CustomTextField,
  tags: ["autodocs"],

  args: {
    id: "first-name",
    label: "First Name",
    type: "text",
    required: true,
    defaultValue: "Darshan",
  },

  argTypes: {
    label: { control: "text" },
    type: {
      control: "select",
      options: ["text", "email", "number"],
    },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    helperText: { control: "text" },
    errorMessage: { control: "text" },
  },
} satisfies Meta<typeof CustomTextField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Email: Story = {
  args: {
    id: "email",
    label: "Email",
    type: "email",
    defaultValue: "darshan@example.com",
  },
};

export const NumberField: Story = {
  args: {
    id: "age",
    label: "Age",
    type: "number",
    defaultValue: "21",
  },
};

export const ErrorState: Story = {
  args: {
    id: "first-name-error",
    label: "First Name",
    defaultValue: "123",
    errorMessage: "Only letters are allowed",
  },
};

export const Disabled: Story = {
  args: {
    id: "disabled-field",
    label: "Mobile Phone",
    defaultValue: "+91987**43210",
    disabled: true,
    helperText: "Phone changes are not supported",
  },
};

export const Controlled: Story = {
  args: {
    id: "controlled-name",
    label: "First Name",
  },

  render: function ControlledStory(args) {
    const [value, setValue] = useState("Darshan");

    return (
      <CustomTextField
        {...args}
        defaultValue={undefined}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    );
  },
};

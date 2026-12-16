import type { Meta, StoryObj } from "@storybook/react";
import CustomInput from "./CustomInput";

const meta = {
  title: "Components/Atoms/Input",
  component: CustomInput,
  tags: ["autodocs"],

  args: {
    placeholder: "Subject",
    variant: "outlined",
    disabled: false,
    fullWidth: false,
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

    type: {
      control: "select",
      options: ["text", "email", "password", "number"],
    },

    fullWidth: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof CustomInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SubjectInput: Story = {
  args: {
    placeholder: "Subject",
  },
};

export const FullNameInput: Story = {
  args: {
    placeholder: "Enter your name",
  },
};

export const DisabledInput: Story = {
  args: {
    placeholder: "Subject",
    disabled: true,
  },
};

export const RequiredInput: Story = {
  args: {
    placeholder: "Subject",
    required: true,
  },
};

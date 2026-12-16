import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react";
import type { SelectChangeEvent } from "@mui/material/Select";

import CustomSelectField from "./CustomSelectField";

const departmentOptions = [
  { label: "Engineering", value: "engineering" },
  { label: "Design", value: "design" },
  { label: "Testing", value: "testing" },
];

const meta = {
  title: "Components/Atoms/CustomSelectField",
  component: CustomSelectField,
  tags: ["autodocs"],

  args: {
    id: "department",
    label: "Department",
    value: "",
    options: departmentOptions,
    onChange: () => {},
  },

  argTypes: {
    label: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    helperText: { control: "text" },
    errorMessage: { control: "text" },
  },
} satisfies Meta<typeof CustomSelectField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function SelectFieldStory(args) {
    const [value, setValue] = useState(args.value);

    const handleChange = (event: SelectChangeEvent<string>) => {
      setValue(event.target.value);
    };

    return <CustomSelectField {...args} value={value} onChange={handleChange} />;
  },
};

export const WithSuggestion: Story = {
  args: {
    helperText: "Select the department you belong to",
  },
};

export const ErrorState: Story = {
  args: {
    errorMessage: "Please select a department",
  },
};

export const Disabled: Story = {
  args: {
    value: "engineering",
    disabled: true,
    helperText: "Department cannot be changed",
  },
};

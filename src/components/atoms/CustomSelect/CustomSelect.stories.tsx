import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react";
import type { SelectChangeEvent } from "@mui/material/Select";

import CustomSelect from "./CustomSelect";

const meta = {
  title: "Components/Atoms/CustomSelect",
  component: CustomSelect,
  tags: ["autodocs"],

  args: {
    value: "",
    options: [
      {
        label: "Engineering",
        value: "engineering",
      },
      {
        label: "Design",
        value: "design",
      },
      {
        label: "Testing",
        value: "testing",
      },
    ],
    onChange: () => {},
  },
} satisfies Meta<typeof CustomSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function SelectStory(args) {
    const [value, setValue] = useState(args.value);

    const handleChange = (event: SelectChangeEvent<string>) => {
      setValue(event.target.value);
    };

    return <CustomSelect {...args} value={value} onChange={handleChange} />;
  },
};

export const Disabled: Story = {
  args: {
    value: "engineering",
    disabled: true,
  },
};

export const ErrorState: Story = {
  args: {
    value: "",
    error: true,
  },
};

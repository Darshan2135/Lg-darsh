import type { Meta, StoryObj } from "@storybook/react";
import FormBuilder from "./formbuilder";

const meta = {
  title: "Components/Organisms/FormBuilder",
  component: FormBuilder,
  tags: ["autodocs"],

  args: {
    defaultValues: {
      firstName: "Anita",
      lastName: "Rao",
      email: "anita@example.com",
      mobilePhone: "+9198......4321",
    },
  },
} satisfies Meta<typeof FormBuilder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
import type { Meta, StoryObj } from "@storybook/react";
import EditorFormBuilder from "./EditorFormBuilder";

const meta = {
  title: "Components/Organisms/EditorFormBuilder",
  component: EditorFormBuilder,
  tags: ["autodocs"],

  args: {
    defaultValues: {
      firstName: "Anita",
      lastName: "Rao",
      email: "anita@example.com",
      mobilePhone: "+9198......4321",
    },
  },
} satisfies Meta<typeof EditorFormBuilder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import CustomButton from "../../atoms/CustomButton/CustomButton";
import SaveConfirmationDialog from "./SaveConfirmationDialog";

const meta = {
  title: "Components/Molecules/SaveConfirmationDialog",
  component: SaveConfirmationDialog,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof SaveConfirmationDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: false,
    onClose: () => {},
    onConfirm: () => {},
  },

  render: function DialogStory() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <CustomButton variant="contained" color="primary" onClick={() => setOpen(true)}>
          Open confirmation
        </CustomButton>

        <SaveConfirmationDialog
          open={open}
          onClose={() => setOpen(false)}
          onConfirm={() => {
            setOpen(false);
            alert("Profile saved successfully!");
          }}
        />
      </>
    );
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";

import ProfileInputField from "./ProfileInputField";

const meta = {
  title: "Components/Molecules/ProfileInputField",
  component: ProfileInputField,
  tags: ["autodocs"],

  args: {
    id: "first-name",
    label: "First name",
    required: false,
    disabled: false,
  },

  argTypes: {
    label: {
      control: "text",
    },

    placeholder: {
      control: "text",
    },

    defaultValue: {
      control: "text",
    },

    helperText: {
      control: "text",
    },

    required: {
      control: "boolean",
    },

    disabled: {
      control: "boolean",
    },

    icon: {
      control: false,
    },
  },
} satisfies Meta<typeof ProfileInputField>;

export default meta;

type Story = StoryObj<typeof meta>;

// ==========================================
// FIRST NAME
// ==========================================

export const FirstName: Story = {
  args: {
    id: "first-name",
    label: "First name",
    defaultValue: "Anita",
    icon: <PersonOutlineIcon />,
  },
};

// ==========================================
// LAST NAME
// ==========================================

export const LastName: Story = {
  args: {
    id: "last-name",
    label: "Last name",
    defaultValue: "Rao",
    icon: <PersonOutlineIcon />,
  },
};

// ==========================================
// EMAIL
// ==========================================

export const Email: Story = {
  args: {
    id: "email",
    label: "Email",
    defaultValue: "anita@example.com",
    icon: <PersonOutlineIcon />,
  },
};

// ==========================================
// MOBILE PHONE
// ==========================================

export const MobilePhone: Story = {
  args: {
    id: "mobile-phone",
    label: "Mobile phone",
    defaultValue: "+9198......4321",
    disabled: true,
    helperText: "Phone changes are not supported",
  },
};

//Error
export const ErrorState: Story = {
  args: {
    id: "email-error",
    label: "Email",
    value: "anita@",
    errorMessage: "Enter a valid email address",
    icon: <PersonOutlineIcon />,
  },
};

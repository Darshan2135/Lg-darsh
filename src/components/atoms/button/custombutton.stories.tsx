// import type { Meta, StoryObj } from "@storybook/react";
// import { Box, Typography } from "@mui/material";
// import type { ButtonProps } from "@mui/material/Button";
// import DownloadIcon from "@mui/icons-material/Download";

// import CustomButton from "./custombutton";
// import { buttonColors } from "../../../themes/theme";

// // ==========================================
// // 1. BUTTON TYPES
// // ==========================================

// const buttonTypes = [
//   {
//     name: "Primary",
//     variant: "contained",
//     color: "primary",
//   },
//   {
//     name: "Secondary",
//     variant: "contained",
//     color: "secondary",
//   },
//   {
//     name: "Outlined",
//     variant: "outlined",
//     color: "primary",
//   },
//   {
//     name: "Tertiary",
//     variant: "tertiary",
//     color: "primary",
//   },
//   {
//     name: "Active (Aqua)",
//     variant: "aqua",
//     color: "primary",
//   },
// ] as const;

// // ==========================================
// // 2. BUTTON STATES
// // ==========================================

// const states = [
//   "Default",
//   "Hover",
//   "Focus",
//   "Active",
//   "Disabled",
//   "Loading",
// ] as const;

// // ==========================================
// // 3. TYPESCRIPT TYPES
// // ==========================================

// type ButtonType = (typeof buttonTypes)[number]["name"];
// type ButtonState = (typeof states)[number];

// // ==========================================
// // 4. HOVER SHADOW
// // ==========================================

// const buttonShadow = "0px 4px 12px 0px #240D3F33";

// // ==========================================
// // 5. STATE STYLES FOR SHOWCASE
// // ==========================================

// function getStateStyles(
//   type: ButtonType,
//   state: ButtonState
// ) {
//   if (state === "Hover") {
//     const backgrounds: Record<ButtonType, string> = {
//       Primary: buttonColors.primaryHover,
//       Secondary: buttonColors.secondaryHover,
//       Outlined: buttonColors.outlinedHover,
//       Tertiary: "transparent",
//       "Active (Aqua)": buttonColors.aquaHover,
//     };

//     return {
//       backgroundColor: backgrounds[type],

//       color:
//         type === "Tertiary"
//           ? buttonColors.secondary
//           : undefined,

//       boxShadow:
//         type === "Tertiary"
//           ? "none"
//           : buttonShadow,
//     };
//   }

//   if (state === "Active") {
//     const backgrounds: Record<ButtonType, string> = {
//       Primary: buttonColors.primaryActive,
//       Secondary: buttonColors.secondaryActive,
//       Outlined: buttonColors.outlinedActive,
//       Tertiary: "transparent",
//       "Active (Aqua)": buttonColors.aqua,
//     };

//     return {
//       backgroundColor: backgrounds[type],

//       color:
//         type === "Tertiary"
//           ? buttonColors.tertiaryActive
//           : undefined,
//     };
//   }

//   if (state === "Focus") {
//     return {
//       outline: `3px solid ${buttonColors.focus}`,
//       outlineOffset: 0,
//     };
//   }

//   return {};
// }

// // ==========================================
// // 6. ALL BUTTON STATES SHOWCASE
// // ==========================================

// function ButtonShowcase() {
//   return (
//     <Box sx={{ p: 3, overflowX: "auto" }}>
//       <Typography variant="h5" sx={{ mb: 3 }}>
//         Button Design System
//       </Typography>

//       <Box
//         sx={{
//           display: "grid",
//           gridTemplateColumns: "130px repeat(6, 150px)",
//           gap: 2,
//           alignItems: "center",
//         }}
//       >
//         {/* Empty first column */}
//         <Box />

//         {/* State headings */}
//         {states.map((state) => (
//           <Typography
//             key={state}
//             variant="caption"
//             sx={{ fontWeight: 600 }}
//           >
//             {state}
//           </Typography>
//         ))}

//         {/* Button rows */}
//         {buttonTypes.map((type) => (
//           <Box key={type.name} sx={{ display: "contents" }}>
//             <Typography>{type.name}</Typography>

//             {states.map((state) => {
//               const isTertiary = type.name === "Tertiary";

//               const buttonWidth = isTertiary
//                 ? state === "Loading"
//                   ? 103
//                   : 68
//                 : state === "Loading"
//                   ? 136
//                   : 102;

//               return (
//                 <CustomButton
//                   key={state}
//                   variant={
//                     type.variant as ButtonProps["variant"]
//                   }
//                   color={type.color}
//                   disabled={state === "Disabled"}
//                   loading={state === "Loading"}
//                   loadingPosition="start"
//                   sx={{
//                     width: buttonWidth,

//                     ...getStateStyles(type.name, state),

//                     "&:hover": {
//                       ...getStateStyles(type.name, state),
//                     },
//                   }}
//                 >
//                   {state === "Loading"
//                     ? "Loading"
//                     : "Button"}
//                 </CustomButton>
//               );
//             })}
//           </Box>
//         ))}
//       </Box>
//     </Box>
//   );
// }

// // ==========================================
// // 7. STORYBOOK META
// // ==========================================

// const meta = {
//   title: "Components/Atoms/Button",
//   component: CustomButton,
//   tags: ["autodocs"],

//   args: {
//     children: "Button",
//     variant: "contained",
//     color: "primary",
//     disabled: false,
//     loading: false,
//   },

//   argTypes: {
//     variant: {
//       control: "select",
//       options: [
//         "contained",
//         "outlined",
//         "tertiary",
//         "aqua",
//       ],
//     },

//     color: {
//       control: "select",
//       options: ["primary", "secondary"],
//     },

//     disabled: {
//       control: "boolean",
//     },

//     loading: {
//       control: "boolean",
//     },

//     loadingPosition: {
//       control: "select",
//       options: ["start", "center", "end"],
//     },

//     children: {
//       control: "text",
//     },
//   },
// } satisfies Meta<typeof CustomButton>;

// export default meta;

// type Story = StoryObj<typeof meta>;

// // ==========================================
// // 8. ALL BUTTON STATES
// // ==========================================

// export const AllButtonStates: Story = {
//   render: () => <ButtonShowcase />,
// };

// // ==========================================
// // 9. INDIVIDUAL BUTTON STORIES
// // ==========================================

// export const Primary: Story = {
//   args: {
//     variant: "contained",
//     color: "primary",
//   },
// };

// export const Secondary: Story = {
//   args: {
//     variant: "contained",
//     color: "secondary",
//   },
// };

// export const Outlined: Story = {
//   args: {
//     variant: "outlined",
//     color: "primary",
//   },
// };

// export const Tertiary: Story = {
//   args: {
//     variant: "tertiary",
//   },
// };

// export const ActiveAqua: Story = {
//   args: {
//     variant: "aqua",
//   },
// };

// // ==========================================
// // 10. DOWNLOAD BUTTON STORIES
// // ==========================================

// export const DownloadButton: Story = {
//   args: {
//     variant: "contained",
//     color: "primary",
//     children: "Download",
//     startIcon: <DownloadIcon />,
//     sx: {
//       width: 154,
//     },
//   },
// };

// export const DisabledDownloadButton: Story = {
//   args: {
//     variant: "contained",
//     color: "primary",
//     children: "Download",
//     startIcon: <DownloadIcon />,
//     disabled: true,
//     sx: {
//       width: 154,
//     },
//   },
// };





import type { Meta, StoryObj } from "@storybook/react";
import DownloadIcon from "@mui/icons-material/Download";

import CustomButton from "./custombutton";

// ==========================================
// STORYBOOK CONFIGURATION
// ==========================================

const meta = {
  title: "Components/Atoms/Button",
  component: CustomButton,
  tags: ["autodocs"],

  args: {
    children: "Button",
    disabled: false,
    loading: false,
  },

  argTypes: {
    variant: {
      control: "select",
      options: [
        "contained",
        "outlined",
        "tertiary",
        "aqua",
      ],
    },

    color: {
      control: "select",
      options: ["primary", "secondary"],
    },

    disabled: {
      control: "boolean",
    },

    loading: {
      control: "boolean",
    },

    loadingPosition: {
      control: "select",
      options: ["start", "center", "end"],
    },

    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof CustomButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// ==========================================
// 1. PRIMARY BUTTON
// ==========================================

export const Primary: Story = {
  args: {
    variant: "contained",
    color: "primary",
  },
};

// ==========================================
// 2. SECONDARY BUTTON
// ==========================================

export const Secondary: Story = {
  args: {
    variant: "contained",
    color: "secondary",
  },
};

// ==========================================
// 3. OUTLINED BUTTON
// ==========================================

export const Outlined: Story = {
  args: {
    variant: "outlined",
    color: "primary",
  },
};

// ==========================================
// 4. TERTIARY BUTTON
// ==========================================

export const Tertiary: Story = {
  args: {
    variant: "tertiary",
  },
};

// ==========================================
// 5. ACTIVE GREEN BUTTON
// ==========================================

export const ActiveGreen: Story = {
  args: {
    variant: "aqua",
  },
};

// ==========================================
// 6. PRIMARY WITH DOWNLOAD ICON
// ==========================================

export const DownloadButton: Story = {
  args: {
    variant: "contained",
    color: "primary",
    children: "Download",
    startIcon: <DownloadIcon />,
    sx: {
      width: 154,
    },
  },
};

// ==========================================
// 7. DISABLED DOWNLOAD BUTTON
// ==========================================

export const DisabledDownloadButton: Story = {
  args: {
    variant: "contained",
    color: "primary",
    children: "Download",
    startIcon: <DownloadIcon />,
    disabled: true,
    sx: {
      width: 154,
    },
  },
};
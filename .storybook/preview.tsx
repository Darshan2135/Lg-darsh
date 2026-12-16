/* oxlint-disable react/only-export-components */

import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { ThemeProvider, CssBaseline } from "@mui/material";
import type { ElementType } from "react";
import theme from "../src/themes/theme";
import "../src/fonts.css";

function ThemeDecorator(Story: ElementType) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Story />
    </ThemeProvider>
  );
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],

  decorators: [ThemeDecorator],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});

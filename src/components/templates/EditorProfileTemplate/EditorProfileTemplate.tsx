import { Box } from "@mui/material";

import Header from "../../../components/organisms/Header/Header";
import Footer from "../../../components/organisms/Footer/Footer";

type EditorProfileTemplateProps = {
  children: React.ReactNode;
};

export default function EditorProfileTemplate({ children }: EditorProfileTemplateProps) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#F8F3FF",
      }}
    >
      <Header activePage="None" />

      <Box
        component="main"
        sx={{
          flex: 1,
          padding: { xs: 2, md: 4 },
        }}
      >
        {children}
      </Box>

      <Footer />
    </Box>
  );
}

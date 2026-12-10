import { Box, Typography, Link } from "@mui/material";
import logo from "../../../assets/images/launch-girls-logo.png";

const footerLinks = [
  {
    title: "EXPLORE",
    links: ["Programs", "Partners", "Impact"],
  },
  {
    title: "ABOUT",
    links: ["Team", "FAQs", "Contact"],
  },
  {
    title: "PORTAL",
    links: ["Sign in", "Reports", "Certificates"],
  },
];

export default function footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        maxWidth: "1232px",
        backgroundColor: "#240D3F",
        padding: { xs: "32px 24px", md: "40px 48px" },
        boxSizing: "border-box",
      }}
    >
      {/* FOOTER TOP */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 4,
        }}
      >
        {/* BRAND */}
        <Box sx={{ width: "280px", maxWidth: "100%" }}>
          <Box
            component="img"
            src={logo}
            alt="Launch Girls"
            sx={{
              width: "96px",
              height: "87.08px",
              objectFit: "contain",
            }}
          />

          <Typography
            sx={{
              fontFamily: '"Proza Libre", sans-serif',
              fontSize: "14px",
              fontWeight: 400,
              lineHeight: 1.45,
              color: "#FFF7F3",
              mt: 1,
            }}
          >
            Empowering young women through skills, mentorship
            and opportunity.
          </Typography>
        </Box>

        {/* FOOTER LINKS */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, max-content)",
            columnGap: { xs: 2, sm: 4, md: "48px" },
            rowGap: 2,
            maxWidth: "100%",
          }}
        >
          {footerLinks.map((group) => (
            <Box key={group.title}>
              <Typography
                sx={{
                  fontFamily: '"Proza Libre", sans-serif',
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#FFF7F3",
                  mb: 1,
                }}
              >
                {group.title}
              </Typography>

              {group.links.map((link) => (
                <Link
                  key={link}
                  href="#"
                  underline="none"
                  sx={{
                    display: "block",
                    fontFamily: '"Proza Libre", sans-serif',
                    fontSize: "13px",
                    lineHeight: 1.45,
                    color: "#FFF7F3",
                    mb: 1,
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  {link}
                </Link>
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      {/* FOOTER BOTTOM */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
          mt: 2,
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Proza Libre", sans-serif',
            fontSize: "13px",
            fontWeight: 400,
            lineHeight: 1.45,
            color: "#E0C2F8",
          }}
        >
          © Launch Girls. All rights reserved.
        </Typography>

        <Box sx={{ display: "flex", gap: 0.5 }}>
          <Link
            href="#"
            underline="hover"
            sx={{
              fontSize: "13px",
              color: "#E0C2F8",
            }}
          >
            Privacy
          </Link>

          <Typography sx={{ color: "#E0C2F8", fontSize: "13px" }}>
            ·
          </Typography>

          <Link
            href="#"
            underline="hover"
            sx={{
              fontSize: "13px",
              color: "#E0C2F8",
            }}
          >
            Terms
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
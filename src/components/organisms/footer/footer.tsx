import { Box, Typography, Link } from "@mui/material";
import logo from "../../../assets/images/launch-girls-logo.png";
import { footerStyles } from "../../../themes/theme/components/footer";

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

export default function Footer() {
  return (
    <Box component="footer" sx={footerStyles.root}>
      {/* FOOTER TOP */}
      <Box sx={footerStyles.top}>
        {/* BRAND */}
        <Box sx={footerStyles.brand}>
          <Box component="img" src={logo} alt="Launch Girls" sx={footerStyles.logo} />

          <Typography sx={footerStyles.brandDescription}>
            Empowering young women through skills, mentorship and opportunity.
          </Typography>
        </Box>

        {/* FOOTER LINKS */}
        <Box sx={footerStyles.linksGrid}>
          {footerLinks.map((group) => (
            <Box key={group.title}>
              <Typography sx={footerStyles.linkHeading}>{group.title}</Typography>

              {group.links.map((link) => (
                <Link key={link} href="#" underline="none" sx={footerStyles.link}>
                  {link}
                </Link>
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      {/* FOOTER BOTTOM */}
      <Box sx={footerStyles.bottom}>
        <Typography sx={footerStyles.copyright}>© Launch Girls. All rights reserved.</Typography>

        <Box sx={footerStyles.bottomLinks}>
          <Link href="#" underline="hover" sx={footerStyles.bottomLink}>
            Privacy
          </Link>

          <Typography sx={footerStyles.separator}>·</Typography>

          <Link href="#" underline="hover" sx={footerStyles.bottomLink}>
            Terms
          </Link>
        </Box>
      </Box>
    </Box>
  );
}

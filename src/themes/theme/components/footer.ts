export const footerStyles = {
  root: {
    width: "100%",
    backgroundColor: "#240D3F",
    padding: { xs: "32px 24px", md: "40px 48px" },
    boxSizing: "border-box",
  },
  top: {
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 4,
  },
  brand: {
    width: "280px",
    maxWidth: "100%",
  },
  logo: {
    width: "96px",
    height: "87.08px",
    objectFit: "contain",
  },
  brandDescription: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: 1.45,
    color: "#FFF7F3",
    mt: 1,
  },
  linksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, max-content)",
    columnGap: { xs: 2, sm: 4, md: "48px" },
    rowGap: 2,
    maxWidth: "100%",
  },
  linkHeading: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "13px",
    fontWeight: 700,
    color: "#FFF7F3",
    mb: 1,
  },
  link: {
    display: "block",
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "13px",
    lineHeight: 1.45,
    color: "#FFF7F3",
    mb: 1,
    "&:hover": {
      textDecoration: "underline",
    },
  },
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 2,
    mt: 2,
  },
  copyright: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "13px",
    fontWeight: 400,
    lineHeight: 1.45,
    color: "#E0C2F8",
  },
  bottomLinks: {
    display: "flex",
    gap: 0.5,
  },
  bottomLink: {
    fontSize: "13px",
    color: "#E0C2F8",
  },
  separator: {
    color: "#E0C2F8",
    fontSize: "13px",
  },
};

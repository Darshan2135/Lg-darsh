export const dataGridStyles = {
  root: {
    width: "100%",
    maxWidth: "1232px",
    backgroundColor: "#FFFFFF",
    border: "1px solid #E6DCF5",
    borderRadius: "12px",
    overflow: "hidden",
  },
  table: {
    minWidth: 700,
  },
  headerRow: {
    height: "44px",
    backgroundColor: "#F8F3FF",
  },
  headerCell: {
    height: "44px",
    padding: "0px 16px",
    borderBottom: "1px solid #E6DCF5",
  },
  headerText: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "12px",
    fontWeight: 700,
    lineHeight: 1.45,
    color: "#240D3F",
  },
  bodyRow: {
    "&:nth-of-type(even)": {
      backgroundColor: "#F8F3FF80",
    },
  },
  bodyCell: {
    padding: "12px 16px",
    borderBottom: "none",
  },
  cellText: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: 1.45,
    color: "#333131",
  },
  pagination: {
    borderTop: "1px solid #E6DCF5",
    fontFamily: '"Proza Libre", sans-serif',
  },
};

export const dataGridHeaderCellStyles = (width?: number) => ({
  ...dataGridStyles.headerCell,
  width,
});

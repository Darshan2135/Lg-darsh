export const successToastStyles = {
  toast: {
    width: "380px",
    maxWidth: "calc(100vw - 32px)",
    minHeight: "49px",
    borderRadius: "12px",
    backgroundColor: "#E6FAF6",
    border: "1px solid #0D3F38",
    boxShadow: "0px 4px 12px 0px #240D3F26",
    padding: "14px 16px",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
  },
  icon: {
    width: "20px",
    height: "20px",
    flexShrink: 0,
  },
  message: {
    marginLeft: "12px",
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: 1.45,
    color: "#0D3F38",
  },
  closeButton: {
    marginLeft: "auto",
    padding: 0,
    width: "16px",
    height: "16px",
  },
  closeIcon: {
    width: "16px",
    height: "16px",
  },
} as const;

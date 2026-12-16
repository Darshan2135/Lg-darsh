export const saveConfirmationDialogStyles = {
  paper: {
    width: "460px",
    maxWidth: "calc(100% - 32px)",
    borderRadius: "20px",
    padding: "24px",
    margin: "16px",
    boxSizing: "border-box",
    backgroundColor: "#FFFFFF",
  },
  backdrop: {
    backgroundColor: "#240D3F80",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontFamily: '"Zilla Slab", serif',
    fontSize: "22px",
    fontWeight: 700,
    fontStyle: "normal",
    lineHeight: 1.45,
    color: "#240D3F",
  },
  closeButton: {
    padding: 0,
    width: "20px",
    height: "20px",
  },
  closeIcon: {
    width: "20px",
    height: "20px",
  },
  description: {
    fontFamily: '"Proza Libre", sans-serif',
    fontSize: "14px",
    fontWeight: 400,
    fontStyle: "normal",
    lineHeight: 1.45,
    color: "#333131",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "36px",
  },
  cancelButton: {
    width: "98px",
    minWidth: "98px",
    padding: 0,
  },
  saveButton: {
    width: "103px",
    minWidth: "103px",
    padding: 0,
  },
} as const;

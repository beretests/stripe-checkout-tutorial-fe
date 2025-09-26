import React from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

interface SnackbarAlertProps {
  open: boolean;
  message: string;
  severity: "success" | "error" | "warning" | "info";
  duration: number;
  action?: { label: string; onClick: () => void };
  onClose: () => void;
}

const SnackbarAlert: React.FC<SnackbarAlertProps> = ({
  open,
  message,
  severity,
  duration,
  action,
  onClose,
}) => (
  <Snackbar
    open={open}
    autoHideDuration={duration}
    onClose={onClose}
    anchorOrigin={{ vertical: "top", horizontal: "center" }}
    sx={{
      "& .MuiPaper-root": {
        borderRadius: 3,
        boxShadow: 3,
        fontSize: 16,
      },
    }}
  >
    <Alert
      onClose={onClose}
      severity={severity}
      variant="filled"
      sx={{
        width: "100%",
        borderRadius: 3,
        fontWeight: 500,
        fontSize: 16,
        alignItems: "center",
        boxShadow: 3,
        bgcolor: (theme) =>
          severity === "success"
            ? theme.palette.success.main
            : severity === "error"
            ? theme.palette.error.main
            : severity === "warning"
            ? theme.palette.warning.main
            : theme.palette.info.main,
        color: "#fff",
      }}
      action={
        action ? (
          <Button
            color="inherit"
            size="small"
            onClick={action.onClick}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 2,
              ml: 1,
            }}
          >
            {action.label}
          </Button>
        ) : null
      }
    >
      {message}
    </Alert>
  </Snackbar>
);

export default SnackbarAlert;

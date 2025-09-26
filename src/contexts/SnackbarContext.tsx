import React, { createContext, useContext, useState, useCallback } from "react";
import SnackbarAlert from "../components/SnackbarAlert/SnackbarAlert";

type SnackbarSeverity = "success" | "error" | "warning" | "info";

interface SnackbarOptions {
  duration?: number;
  action?: { label: string; onClick: () => void };
}

interface SnackbarContextType {
  showSnackbar: (
    message: string,
    severity?: SnackbarSeverity,
    options?: SnackbarOptions
  ) => void;
}

const SnackbarContext = createContext<SnackbarContextType>({
  showSnackbar: () => {},
});

export const useSnackbar = () => useContext(SnackbarContext);

interface SnackbarProviderProps {
  children: React.ReactNode;
}

export function SnackbarProvider({ children }: SnackbarProviderProps) {
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: SnackbarSeverity;
    duration: number;
    action: { label: string; onClick: () => void } | undefined;
  }>({
    open: false,
    message: "",
    severity: "success",
    duration: 6000,
    action: undefined,
  });

  const showSnackbar = useCallback(
    (
      message: string,
      severity: SnackbarSeverity = "success",
      options: SnackbarOptions = {}
    ) => {
      setSnackbar({
        open: true,
        message,
        severity,
        duration: options.duration || 3000,
        action: options.action || undefined,
      });
    },
    []
  );

  const handleClose = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <SnackbarAlert
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        duration={snackbar.duration}
        action={snackbar.action}
        onClose={handleClose}
      />
    </SnackbarContext.Provider>
  );
}

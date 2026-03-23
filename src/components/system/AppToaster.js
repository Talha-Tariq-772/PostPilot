import { memo, useMemo } from "react";
import { Toaster } from "react-hot-toast";
import { useTheme } from "providers/ThemeProvider";

const AppToaster = memo(function AppToaster() {
  const { isDarkMode } = useTheme();

  const toastOptions = useMemo(
    () => ({
      duration: 3200,
      className: "font-sans",
      ariaProps: {
        role: "status",
        "aria-live": "polite",
      },
      style: {
        background: isDarkMode ? "rgba(8, 14, 28, 0.96)" : "rgba(255, 255, 255, 0.98)",
        color: isDarkMode ? "#e2e8f0" : "#0f172a",
        border: `1px solid ${isDarkMode ? "rgba(255,255,255,0.08)" : "#dbe4f1"}`,
        borderRadius: "22px",
        padding: "12px 18px",
        width: "max-content",
        minWidth: "340px",
        maxWidth: "min(540px, calc(100vw - 2rem))",
        whiteSpace: "nowrap",
        fontSize: "14px",
        lineHeight: "20px",
        boxShadow: isDarkMode
          ? "0 24px 56px -28px rgba(2, 6, 23, 0.72)"
          : "0 24px 56px -28px rgba(15, 23, 42, 0.28)",
        backdropFilter: "blur(18px)",
      },
      success: {
        iconTheme: {
          primary: "#0ea5e9",
          secondary: isDarkMode ? "#0f172a" : "#ffffff",
        },
      },
      error: {
        iconTheme: {
          primary: "#ef4444",
          secondary: isDarkMode ? "#0f172a" : "#ffffff",
        },
      },
    }),
    [isDarkMode]
  );

  return (
    <Toaster
      containerClassName="!top-4 !left-4 !right-4 sm:!left-auto sm:!right-5"
      gutter={12}
      position="top-right"
      toastOptions={toastOptions}
    />
  );
});

export { AppToaster };

import { useMemo } from "react";
import type { ReactNode } from "react";
import { createTheme, ThemeProvider, useMediaQuery } from "@mui/material";

// Mirrors the OS color scheme so MUI pages (Dashboard, Admin) match the
// CSS-variable dark mode used by the rest of the app.
export default function MuiThemeProvider({ children }: { children: ReactNode }) {
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");

  const theme = useMemo(
    () =>
      createTheme({
        palette: prefersDark
          ? {
              mode: "dark",
              primary: { main: "#c084fc" },
              background: { default: "#16171d", paper: "#1f2028" },
            }
          : {
              mode: "light",
              primary: { main: "#aa3bff" },
              background: { default: "#ffffff", paper: "#ffffff" },
            },
      }),
    [prefersDark],
  );

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

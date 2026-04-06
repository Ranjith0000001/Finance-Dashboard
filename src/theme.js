import { createTheme } from "@mui/material/styles"

// custom color tokens matching the original design
const sharedTokens = {
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontSize: "1.625rem", fontWeight: 700 },
    h2: { fontSize: "1.25rem", fontWeight: 600 },
    h3: { fontSize: "1rem", fontWeight: 600 },
    subtitle2: {
      fontSize: "0.8125rem",
      fontWeight: 500,
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    },
    body2: { fontSize: "0.875rem" },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 12,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundImage: "none",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
}

export function buildTheme(mode) {
  const isLight = mode === "light"

  return createTheme({
    ...sharedTokens,
    palette: {
      mode,
      primary: {
        main: "#6c5ce7",
        light: "#a78bfa",
        dark: "#5a4bd1",
      },
      secondary: {
        main: "#e17055",
      },
      success: {
        main: "#10b981",
        light: "#d4f5e2",
      },
      error: {
        main: "#ef4444",
        light: "#fde2e2",
      },
      info: {
        main: "#3b82f6",
        light: "#dbeafe",
      },
      background: {
        default: isLight ? "#f0f2f5" : "#0f0f1a",
        paper: isLight ? "#ffffff" : "#1a1a2e",
      },
      divider: isLight ? "#e5e7eb" : "#2a2a3e",
      text: {
        primary: isLight ? "#1a1a2e" : "#e0e0e0",
        secondary: isLight ? "#64748b" : "#94a3b8",
      },
    },
  })
}

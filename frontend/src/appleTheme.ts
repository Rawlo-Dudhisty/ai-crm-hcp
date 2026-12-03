import { createTheme, alpha } from "@mui/material/styles";

const FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Helvetica Neue", Arial, sans-serif';

export const apple = {
  blue: "#0071E3",
  blueHover: "#0077ED",
  ink: "#1D1D1F",
  inkSoft: "#6E6E73",
  canvas: "#F5F5F7",
  hairline: "rgba(0,0,0,0.08)",
  fill: "rgba(120,120,128,0.10)",
  green: "#30D158",
  red: "#FF453A",
  orange: "#FF9F0A",
};

const appleTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: apple.blue },
    secondary: { main: "#5E5CE6" },
    success: { main: "#34C759" },
    warning: { main: "#FF9500" },
    error: { main: "#FF3B30" },
    background: { default: apple.canvas, paper: "#FFFFFF" },
    text: { primary: apple.ink, secondary: apple.inkSoft },
    divider: apple.hairline,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: FONT,
    h1: { fontWeight: 700, letterSpacing: "-0.035em" },
    h2: { fontWeight: 700, letterSpacing: "-0.03em" },
    h4: { fontWeight: 700, letterSpacing: "-0.025em" },
    h5: { fontWeight: 600, letterSpacing: "-0.02em" },
    h6: { fontWeight: 600, letterSpacing: "-0.015em" },
    subtitle1: { fontWeight: 600, letterSpacing: "-0.01em" },
    body1: { letterSpacing: "-0.011em" },
    body2: { letterSpacing: "-0.008em" },
    button: { textTransform: "none", fontWeight: 500, letterSpacing: "-0.01em" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale" },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: "none" } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: true },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: { "&:hover": { backgroundColor: apple.blueHover } },
        },
      ],
      styleOverrides: {
        root: {
          borderRadius: 980,
          padding: "9px 22px",
          transition: "all .2s cubic-bezier(.4,0,.2,1)",
          "&:active": { transform: "scale(.97)" },
        },
        outlined: {
          borderColor: alpha(apple.blue, 0.35),
          "&:hover": { borderColor: apple.blue, backgroundColor: alpha(apple.blue, 0.06) },
        },
      },
    },
    MuiTextField: { defaultProps: { variant: "outlined" } },
    MuiInputLabel: {
      styleOverrides: { root: { fontSize: 15, "&.Mui-focused": { color: apple.blue } } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: apple.fill,
          transition: "all .2s ease",
          "& fieldset": { border: "none" },
          "&:hover": { backgroundColor: "rgba(120,120,128,0.14)" },
          "&.Mui-focused": {
            backgroundColor: "#fff",
            boxShadow: `0 0 0 4px ${alpha(apple.blue, 0.22)}, inset 0 0 0 1px ${apple.blue}`,
          },
        },
      },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: 980, fontWeight: 500 } } },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 14,
          marginTop: 6,
          backdropFilter: "saturate(180%) blur(24px)",
          backgroundColor: "rgba(255,255,255,0.82)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.16)",
          border: `1px solid ${apple.hairline}`,
        },
      },
    },
    MuiMenuItem: { styleOverrides: { root: { borderRadius: 8, margin: "2px 6px", fontSize: 15 } } },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: { backgroundColor: apple.fill, borderRadius: 12, padding: 3, gap: 2 },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          border: "none",
          borderRadius: "10px !important",
          textTransform: "none",
          fontWeight: 500,
          color: apple.ink,
          padding: "8px 16px",
          flex: 1,
          transition: "all .2s ease",
          "&.Mui-selected": {
            backgroundColor: "#fff",
            boxShadow: "0 1px 4px rgba(0,0,0,0.14), 0 0 0 .5px rgba(0,0,0,0.04)",
            "&:hover": { backgroundColor: "#fff" },
          },
        },
      },
    },
    MuiSnackbarContent: { styleOverrides: { root: { borderRadius: 14 } } },
  },
});

export default appleTheme;

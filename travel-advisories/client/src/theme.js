import { createTheme } from "@mui/material/styles";
export default createTheme({
  typography: {
    useNextVariants: true,
  },
  palette: {
    common: { black: "#000", white: "#fff" },
    background: { paper: "#fff", default: "#fafafa" },
    primary: {
      light: "#7986cb",
      main: "rgba(32, 61, 85, 1)",
      dark: "rgba(8, 15, 58, 1)",
      contrastText: "#fff",
    },
    secondary: {
      light: "rgba(64, 255, 155, 1)",
      main: "rgba(24, 152, 152, 1)",
      dark: "rgba(40, 106, 104, 1)",
      contrastText: "#fff",
    },
    error: {
      light: "rgba(255, 78, 78, 1)",
      main: "rgba(255, 18, 0, 1)",
      dark: "#d32f2f",
      contrastText: "#fff",
    },
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.54)",
      disabled: "rgba(0, 0, 0, 0.38)",
      hint: "rgba(0, 0, 0, 0.38)",
    },
  },
});

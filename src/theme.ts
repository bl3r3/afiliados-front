import { createTheme } from "@mui/material/styles";

const themeColors = {
  primary: "#002D5B",
  secondary: "#D93B3B",
};

export const theme = createTheme({
  palette: {
    primary: {
      main: themeColors.primary,
    },
    secondary: {
      main: themeColors.secondary,
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 8,
  },
});

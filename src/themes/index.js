import { createTheme } from "@mui/material/styles";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#D8C3A5",
    },
    secondary: {
      main: "#E58A7B",
    },
    tertiary: {
      main: "#1C1915",
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#267273",
    },
    secondary: {
      main: "#D8C3A5",
    },
    tertiary: {
      main: "#121212",
    },
  },
});

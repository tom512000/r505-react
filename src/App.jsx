import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import useTheme from "./themes/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header toggleTheme={toggleTheme} />
      <Main />
      <Footer />
    </ThemeProvider>
  );
}

export default App;

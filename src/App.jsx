import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import { lightTheme, darkTheme } from "./themes/index";

function App() {
  const [useTheme, setUseTheme] = useState(lightTheme);
  const toggleTheme = () => {
    setUseTheme(useTheme === lightTheme ? darkTheme : lightTheme);
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Header />
      <Main />
      <Footer />
    </ThemeProvider>
  );
}

export default App;

import React, { useContext } from "react";
import { ThemeProvider as MuiThemeProvider, CssBaseline } from "@mui/material";
import PropTypes from "prop-types";
import ThemeContext from "./index";
import useTheme from "../../themes/useTheme";

export function ThemeProvider({ children }) {
  const providerTheme = useTheme();

  return (
    <ThemeContext.Provider value={providerTheme}>
      <MuiThemeProvider theme={providerTheme.theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useThemeContext = () => useContext(ThemeContext);

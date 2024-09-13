import React from "react";
import { AppBar, Toolbar, Container, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useThemeContext } from "../context/theme/Provider";

function Footer() {
  const { theme, toggleTheme } = useThemeContext();
  const isDarkMode = theme.palette.mode === "dark";

  return (
    <AppBar
      position="fixed"
      sx={{
        top: "auto",
        bottom: 0,
      }}
    >
      <Container maxWidth="xl" sx={{ backgroundColor: "primary.main" }}>
        <Toolbar
          disableGutters
          component="div"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: "primary.main",
          }}
        >
          <IconButton aria-label="toggle theme" onClick={toggleTheme}>
            {isDarkMode ? (
              <WbSunnyIcon sx={{ color: "tertiary" }} />
            ) : (
              <DarkModeIcon sx={{ color: "tertiary" }} />
            )}
          </IconButton>
          <IconButton aria-label="notifications">
            <NotificationsIcon sx={{ color: "tertiary" }} />
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Footer;

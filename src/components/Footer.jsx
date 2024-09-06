import React from "react";
import { AppBar, Toolbar, Container, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import NotificationsIcon from "@mui/icons-material/Notifications";

function Footer() {
  return (
    <AppBar
      position="fixed"
      sx={{
        top: "auto",
        bottom: 0,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          component="div"
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <IconButton aria-label="delete">
            <DarkModeIcon sx={{ color: "white" }} />
          </IconButton>
          <IconButton aria-label="delete">
            <NotificationsIcon sx={{ color: "white" }} />
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Footer;

import React from "react";
import { AppBar, Toolbar, Typography, Container } from "@mui/material";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";

function Header() {
  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <ChecklistRoundedIcon
            sx={{
              display: { xs: "none", md: "flex" },
              borderRadius: 50,
              backgroundColor: "#9B27B0",
              padding: 1,
              color: "#1976D2",
            }}
          />
          <Typography
            variant="h6"
            noWrap
            component="h1"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontFamily: "roboto",
              fontWeight: 400,
              textDecoration: "none",
            }}
          >
            Tasklists manager!
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;

import React from "react";
import { AppBar, Toolbar, Typography, Container } from "@mui/material";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";

function Header() {
  return (
    <AppBar position="static">
      <Container maxWidth="xl" sx={{ backgroundColor: "primary.main" }}>
        <Toolbar disableGutters sx={{ backgroundColor: "primary.main" }}>
          <ChecklistRoundedIcon
            color="primary"
            sx={{
              padding: 0.5,
              borderRadius: 50,
              fontSize: 28,
              backgroundColor: "secondary.main",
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

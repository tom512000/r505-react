import React from "react";
import { Container, Button } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

function Main() {
  return (
    <Container
      maxWidth="xl"
      sx={{
        display: "flex",
        justifyContent: "center",
        marginTop: 2,
        backgroundColor: "white",
      }}
    >
      <Button
        variant="outlined"
        sx={{
          marginX: 0.5,
          fontFamily: "roboto",
          fontWeight: 700,
        }}
        startIcon={<ErrorIcon />}
      >
        ERROR
      </Button>
      <Button
        variant="outlined"
        sx={{
          marginX: 0.5,
          fontFamily: "roboto",
          fontWeight: 700,
        }}
        startIcon={<WarningAmberIcon />}
      >
        WARNING
      </Button>
      <Button
        variant="outlined"
        sx={{
          marginX: 0.5,
          fontFamily: "roboto",
          fontWeight: 700,
        }}
        startIcon={<InfoIcon />}
      >
        INFO
      </Button>
      <Button
        variant="outlined"
        sx={{
          marginX: 0.5,
          fontFamily: "roboto",
          fontWeight: 700,
        }}
        startIcon={<CheckCircleOutlineIcon />}
      >
        SUCCESS
      </Button>
    </Container>
  );
}

export default Main;

import React from "react";
import { Container, Button, CircularProgress, Typography } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useDispatch } from "react-redux";
import { addNotification } from "../store/slices/notifications";
import { useGetCurrentUser } from "../store/slices/tasks";
import LoginForm from "./LoginForm";
import useRegisterSw from "../serviceWorker/RegisterSw";

export default function Main() {
  const dispatch = useDispatch();
  function handleNotification(content, type) {
    dispatch(
      addNotification({
        content,
        type,
      }),
    );
  }

  const { data: user, error, isLoading } = useGetCurrentUser(undefined);

  const isSwRegistered = useRegisterSw({
    serviceWorkerPath: "/sw.js",
    onNotification: (notification, info) => {
      handleNotification(notification, info);
    },
  });

  if (isLoading || !isSwRegistered) {
    return <CircularProgress />;
  }

  return (
    <Container
      maxWidth="xl"
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        marginTop: 2,
      }}
    >
      {error ? (
        <LoginForm />
      ) : (
        <>
          <Typography variant="h3" gutterBottom>
            Bienvenue, {user.name} !
          </Typography>
          <div>
            <Button
              variant="outlined"
              sx={{
                marginX: 0.5,
                fontFamily: "roboto",
                fontWeight: 700,
              }}
              startIcon={<ErrorIcon />}
              onClick={() => handleNotification("Erreur détectée", "error")}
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
              onClick={() =>
                handleNotification("Avertissement émis", "warning")
              }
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
              onClick={() =>
                handleNotification("Information importante", "info")
              }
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
              onClick={() =>
                handleNotification("Succès de l'opération", "success")
              }
            >
              SUCCESS
            </Button>
          </div>
        </>
      )}
    </Container>
  );
}

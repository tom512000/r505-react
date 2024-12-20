import React from "react";
import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  Input,
} from "@mui/material";
import { useAuthenticateMutation } from "../store/slices/tasks";
import {useDispatch} from "react-redux";

export default function LoginForm() {
  const [authenticate, { isLoading, isError }] = useAuthenticateMutation();

  function handleSubmit(event) {
    event.preventDefault();

    authenticate({
      login: event.currentTarget.id.value,
      password: event.currentTarget.pw.value,
    })
      .then((response) => {
        if (response.error) {
          console.error("Erreur d'authentification :", response.error);
        } else {
          console.log("Utilisateur connecté :", response.data);
        }
      })
      .catch(console.error);
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      style={{
        width: "100%",
        height: "100%",
        minHeight: "85vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FormControl sx={{ width: "250px" }}>
        <Input type="text" placeholder="Identifiant" name="id" required>
          Identifiant
        </Input>
      </FormControl>
      <FormControl sx={{ width: "250px", mt: 2 }}>
        <Input type="password" placeholder="Mot de passe" name="pw" required>
          Mot de passe
        </Input>
      </FormControl>
      <Button
        type="submit"
        disabled={isLoading}
        variant="contained"
        sx={{ width: "250px", mt: 3 }}
      >
        {isLoading ? "Connexion en cours..." : "Se connecter"}
      </Button>
      {isError && <p style={{ color: "red" }}>Erreur de connexion</p>}
      <FormGroup sx={{ width: "250px" }} aria-label="position" row>
        <FormControlLabel
          value="bottom"
          control={<Checkbox />}
          label="Rester connecté"
          labelPlacement="end"
          sx={{ mt: 1 }}
        />
      </FormGroup>
      <Button
        variant="outlined"
        sx={{ width: "250px", mt: 2 }}
        href="https://iut-rcc-infoapi.univ-reims.fr/tasks/register"
      >
        S&apos;inscrire
      </Button>
      <Button
        variant="outlined"
        sx={{ width: "250px", mt: 1, fontSize: 12.5 }}
        href="https://iut-rcc-infoapi.univ-reims.fr/tasks/reset-password"
      >
        Réinitialiser mon mot de passe
      </Button>
    </form>
  );
}

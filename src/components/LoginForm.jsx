import React, { useState } from "react";
import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  Input,
} from "@mui/material";
import { useAuthenticateMutation } from "../store/slices/tasks";

export default function LoginForm() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [authenticate] = useAuthenticateMutation();

  function handleSubmit(event) {
    event.preventDefault();

    authenticate({ login, password }).then(console.log).catch(console.error);
  }

  return (
    <form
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
        <Input
          type="text"
          placeholder="Identifiant"
          name="id"
          onChange={(e) => setLogin(e.target.value)}
          required
        >
          Identifiant
        </Input>
      </FormControl>
      <FormControl sx={{ width: "250px", mt: 2 }}>
        <Input
          type="password"
          placeholder="Mot de passe"
          name="pw"
          onChange={(e) => setPassword(e.target.value)}
          required
        >
          Mot de passe
        </Input>
      </FormControl>
      <Button type="submit" variant="contained" sx={{ width: "250px", mt: 3 }}>
        Se connecter
      </Button>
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

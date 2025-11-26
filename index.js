const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({
    equipo: ["Integrante 1", "Integrante 2", "Integrante 3"]
  });
});

app.get("/ulsa", (req, res) => {
  res.send("La misión de la Universidad La Salle es formar profesionales con valor y compromiso social.");
});

app.get("/saludar/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  res.send(`Hola ${nombre}`);
});

module.exports = app;

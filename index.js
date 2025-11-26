const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({
    equipo: ["Cristhian Loya", "Sebastian Nevarez"]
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

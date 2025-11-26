const express = require("express");
const app = express();

// Ruta raíz: muestra los integrantes
app.get("/", (req, res) => {
  res.json({
    equipo: ["Integrante 1", "Integrante 2", "Integrante 3"]
  });
});

// /ulsa : misión de la ULSA
app.get("/ulsa", (req, res) => {
  res.send("La misión de la Universidad La Salle es formar profesionales con valor y compromiso social.");
});

// /saludar/{nombre}
app.get("/saludar/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  res.send(`Hola ${nombre}`);
});

// Puerto para Vercel (no se usa local)
const port = process.env.PORT || 3000;
app.listen(port, () => console.log("API funcionando en el puerto " + port));

module.exports = app;   // IMPORTANTE para Vercel

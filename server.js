const express = require("express");
const app = express();

const PORT = 3000;

app.use(express.static("public"));
app.use("/images", express.static("images"));

const personajes = [
  { id: 1, nombre: "Bluey", edad: 6, raza: "Blue Heeler", imagen: "/images/personajes/Bluey.jpg" },
  { id: 2, nombre: "Bingo", edad: 4, raza: "Red Heeler", imagen: "/images/personajes/Bingo.jpg" },
  { id: 3, nombre: "Bandit", edad: 40, raza: "Blue Heeler", imagen: "/images/personajes/Bandit.jpg" },
  { id: 4, nombre: "Chilli", edad: 38, raza: "Red Heeler", imagen: "/images/personajes/Chilli.jpg" },
  { id: 5, nombre: "Muffin", edad: 3, raza: "Blue Heeler", imagen: "/images/personajes/Muffin.jpg" },
  { id: 6, nombre: "Socks", edad: 1, raza: "Blue Heeler", imagen: "/images/personajes/Socks.jpg" },
  { id: 7, nombre: "Lucky", edad: 6, raza: "Golden Retriever", imagen: "/images/personajes/Lucky.jpg" },
  { id: 8, nombre: "Chloe", edad: 6, raza: "Dalmatian", imagen: "/images/personajes/Chloe.jpg" },
  { id: 9, nombre: "Coco", edad: 6, raza: "Poodle", imagen: "/images/personajes/Coco.jpg" },
  { id: 10, nombre: "Snickers", edad: 6, raza: "Dachshund", imagen: "/images/personajes/Snickers.jpg" },
  { id: 11, nombre: "Honey", edad: 6, raza: "Beagle", imagen: "/images/personajes/Honey.jpg" },
  { id: 12, nombre: "Rusty", edad: 6, raza: "Kelpie", imagen: "/images/personajes/Rusty.jpg" },
  { id: 13, nombre: "Indy", edad: 6, raza: "Afghan Hound", imagen: "/images/personajes/Indy.jpg" },
  { id: 14, nombre: "Mackenzie", edad: 6, raza: "Border Collie", imagen: "/images/personajes/Mackenzie.jpg" },
  { id: 15, nombre: "Jack", edad: 6, raza: "Jack Russell Terrier", imagen: "/images/personajes/Jack.jpg" },
  { id: 16, nombre: "Winton", edad: 6, raza: "Bulldog", imagen: "/images/personajes/Winton.jpg" }
];

app.get("/personajes", (req, res) => {
  res.json(personajes);
});

app.get("/personajes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const personaje = personajes.find(p => p.id === id);

  if (!personaje) {
    return res.status(404).json({ error: "Personaje no encontrado" });
  }

  res.json(personaje);
});

app.get("/buscar/:nombre", (req, res) => {

  const nombreBuscado = req.params.nombre.toLowerCase();

  const resultados = personajes.filter(p =>
    p.nombre.toLowerCase().includes(nombreBuscado)
  );

  if (resultados.length === 0) {
    return res.status(404).json({ mensaje: "Personaje no encontrado" });
  }

  res.json(resultados);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
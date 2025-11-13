const express = require('express');
const app = express();
const PORT = 3000;

// Importa el archivo JSON directamente como un objeto JavaScript
const datosJson = require('./libros.json');

// Define una ruta para servir el JSON
app.get('/api', (req, res) => {
  // Usa res.json() para enviar el objeto JSON como respuesta
    res.json(datosJson);
});

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Servidor Express escuchando en http://localhost:${PORT}`);
});


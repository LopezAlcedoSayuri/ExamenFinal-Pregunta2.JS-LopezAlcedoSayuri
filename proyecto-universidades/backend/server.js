const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001;

app.use(cors());

app.get('/api/universidades', async (req, res) => {
  try {
 const respuesta = await axios.get(
  'http://universities.hipolabs.com/search?country=Peru' 
);
    const universidades = respuesta.data.map((u) => ({
      nombre: u.name,
      pais: u.country,
      dominio: u.domains?.[0] || 'No registrado',
      paginaWeb: u.web_pages?.[0] || 'No registrada',
    }));

    res.json(universidades);
  } catch (error) {
    console.error('Error al consultar la API externa:', error.message);
    res.status(500).json({
      error: 'No se pudo obtener la lista de universidades',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
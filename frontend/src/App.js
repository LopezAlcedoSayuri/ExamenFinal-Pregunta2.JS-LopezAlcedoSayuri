import { useState } from 'react';
import './App.css';

function App() {
  const [busqueda, setBusqueda] = useState('');
  const [universidades, setUniversidades] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const buscarUniversidades = async () => {
    setCargando(true);
    setError(null);

    try {
      // Usamos un Proxy para evitar bloqueos de CORS y de HTTPS en la nube
      const urlApi = 'http://universities.hipolabs.com/search?country=Peru';
      const urlProxy = `https://api.allorigins.win/get?url=${encodeURIComponent(urlApi)}`;
      
      const respuesta = await fetch(urlProxy);

      if (!respuesta.ok) {
        throw new Error('Error en la red');
      }

      const datosEnvueltos = await respuesta.json();
      const datosReales = JSON.parse(datosEnvueltos.contents);
      
      // Mapeamos los datos
      const datosLimpios = datosReales.map((u) => ({
        nombre: u.name,
        pais: u.country,
        dominio: u.domains?.[0] || 'No registrado',
        paginaWeb: u.web_pages?.[0] || 'No registrada',
      }));

      setUniversidades(datosLimpios);
    } catch (err) {
      setError('No se pudieron cargar las universidades. Intenta de nuevo.');
      console.error(err); 
    } finally {
      setCargando(false);
    }
  };

  const universidadesFiltradas = universidades.filter((u) =>
    u.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="contenedor">
      <h1> Universidades del Perú</h1>

      <div className="buscador">
        <input
          type="text"
          placeholder="Buscar universidad..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button onClick={buscarUniversidades}>Cargar universidades</button>
      </div>

      {cargando && <p className="cargando">Cargando...</p>}
      {error && <p className="error">{error}</p>}

      {!cargando && !error && (
        <ul className="lista">
          {universidadesFiltradas.map((u) => (
            <li key={u.dominio} className="tarjeta">
              <h3>{u.nombre}</h3>
              <p><strong>País:</strong> {u.pais}</p>
              <p><strong>Dominio:</strong> {u.dominio}</p>
              <a href={u.paginaWeb} target="_blank" rel="noreferrer">
                {u.paginaWeb}
              </a>
            </li>
          ))}
        </ul>
      )}

      {!cargando && !error && universidadesFiltradas.length === 0 && universidades.length > 0 && (
        <p>No se encontraron universidades con ese nombre.</p>
      )}
    </div>
  );
}

export default App;
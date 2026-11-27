import { useState } from "react";
import { createRoot } from "react-dom/client";

// Lista predefinida (fuera del componente, porque nunca cambia)
const ANIMALES = [
  "Perro",
  "Gato",
  "Pez",
  "Caballo",
  "Gallina",
  "Pato",
  "Conejo",
  "Tortuga",
];

function FiltroBusqueda() {
  // 1. Estado para el texto de búsqueda
  const [textoBusqueda, setTextoBusqueda] = useState("");

  // 2. Lista filtrada (¡sin useState!)
  const animalesFiltrados = ANIMALES.filter((animal) =>
    animal.toLowerCase().includes(textoBusqueda.toLowerCase()),
  );

  return (
    <div>
      <h1>Filtro de búsqueda</h1>

      {/* 3. Input controlado */}
      <input
        type="text"
        value={textoBusqueda}
        onChange={(e) => setTextoBusqueda(e.target.value)}
        placeholder="Buscar animal..."
      />

      <ul>
        {animalesFiltrados.map((animal) => (
          <li key={animal}>{animal}</li>
        ))}
      </ul>

      {/* 5. Mensaje si no hay resultados */}
      {animalesFiltrados.length === 0 && (
        <p>No se encontraron animales que coincidan con la búsqueda.</p>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<FiltroBusqueda />);

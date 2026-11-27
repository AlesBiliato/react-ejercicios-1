import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

const CLAVE = "tareas";

function ListaTareas() {
  // Carga inicial desde localStorage
  const [tareas, setTareas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CLAVE)) ?? [];
    } catch {
      return [];
    }
  });
  const [texto, setTexto] = useState("");

  // Guarda en localStorage cada vez que cambian las tareas
  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(tareas));
  }, [tareas]);

  const agregar = (e) => {
    e.preventDefault();
    if (texto.trim() === "") return;
    setTareas([...tareas, { id: Date.now(), texto: texto.trim(), hecha: false }]);
    setTexto("");
  };

  const alternar = (id) => {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  };

  const limpiarCompletadas = () => {
    setTareas(tareas.filter((t) => !t.hecha));
  };

  return (
    <div>
      <h1>Lista de tareas</h1>
      <form onSubmit={agregar}>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Nueva tarea"
        />{" "}
        <button type="submit">Agregar</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={t.hecha}
                onChange={() => alternar(t.id)}
              />{" "}
              <span style={{ textDecoration: t.hecha ? "line-through" : "none" }}>
                {t.texto}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <button onClick={limpiarCompletadas}>Limpiar completadas</button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<ListaTareas />);

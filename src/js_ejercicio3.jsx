import { useState } from "react";
import { createRoot } from "react-dom/client";

function ListaDinamica() {
  // 1. Estado para el texto del input
  const [textoInput, setTextoInput] = useState("");
  // 2. Estado para la lista de elementos
  const [elementos, setElementos] = useState([]);

  // 3. Función para agregar un elemento
  const agregarElemento = () => {
    if (textoInput.trim() !== "") {
      setElementos([
        ...elementos,
        { id: Date.now(), texto: textoInput.trim() },
      ]);
      setTextoInput("");
    }
  };

  // 4. Función para eliminar un elemento (recibe su id)
  const eliminarElemento = (id) => {
    setElementos(elementos.filter((elemento) => elemento.id !== id));
  };

  return (
    <div>
      <h1>Lista dinámica</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          agregarElemento();
        }}
      >
        <input
          type="text"
          value={textoInput}
          onChange={(e) => setTextoInput(e.target.value)}
          placeholder="Ingrese un elemento"
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {/* 7. Pintar la lista: cada elemento con su texto y un botón "Eliminar" */}
        {elementos.map((elemento) => (
          <li key={elemento.id}>
            {elemento.texto}
            <button onClick={() => eliminarElemento(elemento.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<ListaDinamica />);

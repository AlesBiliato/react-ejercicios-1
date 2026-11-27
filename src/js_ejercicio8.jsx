import { useState } from "react";
import { createRoot } from "react-dom/client";

function ContadorPalabras() {
  // 1. Estado para el texto
  const [texto, setTexto] = useState("");
  // 2. Número de caracteres (sin espacios ni saltos de línea)
  const numeroCaracteres = texto.replace(/\s/g, "").length;
  // 3. Número de palabras
  const numeroPalabras =
    texto.trim() === "" ? 0 : texto.trim().split(/\s+/).length;

  return (
    <div>
      <h1>Contador de palabras y caracteres</h1>

      {/* 4. Textarea controlado */}
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe algo..."
        rows={6}
        cols={50}
      />
      <p>
        Número de caracteres (sin espacios ni saltos de línea):{" "}
        {numeroCaracteres}
      </p>
      <p>Número de palabras: {numeroPalabras}</p>
      {/* 5. Mostrar los dos contadores */}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<ContadorPalabras />);

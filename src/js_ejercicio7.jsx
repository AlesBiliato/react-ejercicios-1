import { useState } from "react";
import { createRoot } from "react-dom/client";

const CARACTERES =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{};:,.<>?";

function GeneradorContrasenas() {
  const [longitud, setLongitud] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");

  const generar = () => {
    const n = parseInt(longitud, 10);
    if (Number.isNaN(n) || n < 4) {
      setError("La longitud debe ser mayor o igual a 4");
      setContrasena("");
      return;
    }
    let resultado = "";
    for (let i = 0; i < n; i++) {
      resultado += CARACTERES[Math.floor(Math.random() * CARACTERES.length)];
    }
    setError("");
    setContrasena(resultado);
  };

  return (
    <div>
      <h1>Generador de contraseñas</h1>
      <input
        type="number"
        value={longitud}
        onChange={(e) => setLongitud(e.target.value)}
        placeholder="Longitud"
      />{" "}
      <button onClick={generar}>Generar contraseña</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {contrasena && (
        <p>
          Contraseña: <code>{contrasena}</code>
        </p>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<GeneradorContrasenas />);

import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

const dosDigitos = (n) => String(n).padStart(2, "0");

function Temporizador() {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);

  // El intervalo existe solo mientras el temporizador está activo
  useEffect(() => {
    if (!activo) return;
    const id = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [activo]);

  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const seg = segundos % 60;

  const reiniciar = () => {
    setActivo(false);
    setSegundos(0);
  };

  return (
    <div>
      <h1>Temporizador</h1>
      <p style={{ fontSize: "2rem", fontFamily: "monospace" }}>
        {dosDigitos(horas)}:{dosDigitos(minutos)}:{dosDigitos(seg)}
      </p>
      <button onClick={() => setActivo(true)} disabled={activo}>
        Iniciar
      </button>
      <button onClick={() => setActivo(false)} disabled={!activo}>
        Pausar
      </button>
      <button onClick={reiniciar}>Reiniciar</button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Temporizador />);

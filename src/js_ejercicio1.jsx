import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

// Función auxiliar: devuelve un color aleatorio
const generarColorAleatorio = () => {
  const letras = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * letras.length)];
  }
  return color;
};

function CambiadorColor() {
  // 2. Estado para guardar el color actual
  const [color, setColor] = useState("lightgray");

  // El color se aplica al fondo de toda la página
  useEffect(() => {
    document.body.style.backgroundColor = color;
  }, [color]);

  // 3. Función que cambia el color
  const cambiarColor = () => {
    setColor(generarColorAleatorio());
  };

  return (
    <div>
      <h1>Cambiador de color</h1>
      <button onClick={cambiarColor}>Cambiar color</button>
      <p>Color actual: {color}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<CambiadorColor />);

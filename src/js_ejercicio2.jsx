import { useState } from "react";
import { createRoot } from "react-dom/client";

function ContadorClics() {
  // Estado
  const [clics, setClics] = useState(0);

  // Función que suma un clic
  const sumarClic = () => {
    setClics((valorAnterior) => valorAnterior + 1);
  };

  return (
    <div>
      <h1>Contador de clics</h1>
      <p>Clics: {clics}</p>
      <button onClick={sumarClic}>Contar clics</button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<ContadorClics />);

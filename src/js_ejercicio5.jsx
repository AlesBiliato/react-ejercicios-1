import { useState } from "react";
import { createRoot } from "react-dom/client";

function Calculadora() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [resultado, setResultado] = useState("");

  const calcular = (operacion) => {
    if (a.trim() === "" || b.trim() === "") {
      setResultado("Error: introduce los dos números");
      return;
    }
    const x = Number(a);
    const y = Number(b);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      setResultado("Error: valores no válidos");
      return;
    }
    if (operacion === "/" && y === 0) {
      setResultado("Error: no se puede dividir entre cero");
      return;
    }
    const operaciones = {
      "+": x + y,
      "-": x - y,
      "*": x * y,
      "/": x / y,
    };
    setResultado(`Resultado: ${operaciones[operacion]}`);
  };

  return (
    <div>
      <h1>Calculadora sencilla</h1>
      <input
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
        placeholder="Número 1"
      />{" "}
      <input
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
        placeholder="Número 2"
      />
      <div>
        <button onClick={() => calcular("+")}>Sumar</button>
        <button onClick={() => calcular("-")}>Restar</button>
        <button onClick={() => calcular("*")}>Multiplicar</button>
        <button onClick={() => calcular("/")}>Dividir</button>
      </div>
      <p>{resultado}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Calculadora />);

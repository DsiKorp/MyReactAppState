import { useState, useEffect } from "react";

const CounterWithEffect = () => {
  const [count, setCount] = useState(0);

  // useEffect para ejecutar un efecto secundario cuando el estado 'count' cambia
  useEffect(() => {
    // Efecto secundario: registrar el valor del contador en la consola del navegador
    console.log(`El contador cambió a: ${count}`);  
  }, [count])  /* count es la dependencia para detectar cambios en el estado */

  return (
    <div>
      <p>El contador está en: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
      {" "}
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default CounterWithEffect;
import { useState } from "react";

const Counter = () => {
  // estado inicial del contador en 0
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>El contador está en: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
      {" "}
      <button onClick={() => setCount(count - 1)}>Decrementar</button>
    </div>
  )
}

export default Counter;
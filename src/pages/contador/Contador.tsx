import { useState } from "react";

function Contador() {
  
  const [contador, setContador] = useState<number>(0);

  return (
    <div>
      <h2>Componente Contador</h2>
      <p> Valor Inicial: {contador} </p>
      <button onClick={() => setContador(contador + 1)}>Adicionar 1</button>
    </div>
   
  )
}

export default Contador
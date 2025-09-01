import { useState } from "react";
import "./App.css";

function App() {
  var nome = "Cleiton";

  const [name, setName] = useState();

  function mudarNome(event) {

    setName(event.target.value)

  }

  const [lastname, setLastname] = useState();

  function mudarSobreNome(event) {
    
    setLastname(event.target.value)

  }

  return (
    <>
      <p>Informe seu nome</p>
      <input onChange={mudarNome}/>
      <input onChange={mudarSobreNome}/>

      <p>{nome}</p>
      <p>Seu nome: {name}</p>
      <p>Seu sobrenome: {lastname}</p>
    </>
  );
}

export default App;

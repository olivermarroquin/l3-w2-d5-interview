import { useState } from "react";

import "./App.css";
import Pets from "./components/Pets";
import pets from "./pets";

function App() {
  const [count, setCount] = useState(0);

  const petName = pets.map((pet) => <Pets key={pet.id} name={pet.name} />);

  return <>{petName}</>;
}

export default App;

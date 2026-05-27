import { useState } from "react";

export default function App() {
  const [input1, setInput1] = useState(0);
  const [input2, setInput2] = useState(0);
  const [result, setResult] = useState(0);

  const saberi = () => {
    setResult(Number (input1) + Number (input2));
  }
  return (
    <div className="input-container">
    <input type="number" value={input1} onChange={(e) => setInput1(e.target.value)} />
    <input type="number" value={input2} onChange={(e) => setInput2(e.target.value)} />
    <input type="button" value="Saberi" onClick={saberi}  />

    <h2>Rezultat: {result}</h2>

      
    </div>
  );
}





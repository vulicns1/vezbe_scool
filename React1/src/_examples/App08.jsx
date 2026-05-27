import { useState } from "react";

export default function App() {
  const [inputValueA, setInputValueA] = useState("");
  const [inputValueB, setInputValueB] = useState("");

  const handleInputValueA = (event) => {
    // console.log("value ", event.target.value);
    setInputValueA(event.target.value);
  };

  const handleInputValueB = (e) => { // skracenica event (e)
    // console.log(e);
    setInputValueB(e.target.value);
  };

  return (
    <>
    <input type="text" value={inputValueA} onChange={handleInputValueA} />
    <h3>Input value A: {inputValueA}</h3>

    { /*<input type="text" value={inputValueB} onChange={handleInputValueB} /> */}
    <input type="text" value={inputValueB} 
    onChange={(e) => setInputValueB(e.target.value)} />
    <h3>Input value B: {inputValueB}</h3>
    </>
 
  );
}




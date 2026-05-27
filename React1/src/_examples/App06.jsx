import { useState } from "react";

export default function App() {
  const [counter, setCounter] = useState(0);

  const addNumber = (number) => {
    console.log("addNumber");
    setCounter(counter + number);
  };

  return (
  <>
  <input type="button" value="Increment" onClick={() => addNumber(10)} />
  <h3>Counter value: {counter}</h3>
      </>
    
    );
}



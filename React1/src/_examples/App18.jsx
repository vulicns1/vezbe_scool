import { Button } from "antd";
import { Input } from "antd";
import { useState } from "react";

export default function App() {
const [inputValue, setInputValue] = useState("");

  const handleClick = () => {
    console.log("handleClick");
  };

  

  return (
    <>
    <Button type="primary" onClick={handleClick}>Antd example</Button>

    <Input  value={inputValue} onChange={(e) => setInputValue(e.target.value) }/>
    <h3>State value: {inputValue}</h3>
    </>
  );
}

// Importovati Input komponentu
// Kreirati state za tu komponentu
// Uvezati komponentu i state
// Prikazati state

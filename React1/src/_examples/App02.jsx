import Header from "./components/Header";
import Content from "./components/Content";
import { useState } from "react";

function App() {
  const [header] =useState("Header value from state");
  const [text] =useState("Content value from state");
  const [num] = useState(100);
  // const [text] =useState("Moje ime je Irena");
  // const [num] =useState(10);

  console.log(header);


  return (
    <>
    <h1>App - {header}</h1>
    <Header title={header} />
    <Content text={text} number={num} />
    
      
    </>
  );
}

export default App

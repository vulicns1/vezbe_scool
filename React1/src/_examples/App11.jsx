import { useState } from "react";
import Button from "./components/Button";


export default function App() {
  const [counter, setCounter] = useState(0);

  const addNumber = () => {
    // console.log("addNumber");
    setCounter(counter + 1);
    };

  const subNumber = () => {
    // console.log("subNumber");
    if(counter > 0) {
    setCounter(counter - 1);
  }
    };
  
  const resNumber = () => {
    // console.log("resNumber");
    setCounter(0);
  };

  return (
    <>
    <Button label="Save"
    handleClick={addNumber} className="btn" />

    {/* <input 
    type="button" 
    value="Add" 
    onClick={addNumber} 
    className="btn" />
    <input 
    type="button" 
    value="Subtract" 
    onClick={subNumber} 
    className="btn" />
    <input 
    type="button" 
    value="Reset" 
    onClick={resNumber} 
  className="btn" /> */}

  <Button 
  label="Add" 
  handleClick={addNumber}
  className="btn" />
  <Button 
  label="Substract" 
  handleClick={subNumber}
  disabled={counter === 0}  
  className="btn" />
  <Button 
  label="Reset" 
  handleClick={resNumber}
  disabled={counter === 0}
  className="btn btn-warning" />

    <h2>Number: {counter}</h2>

    </>
 
  );
}




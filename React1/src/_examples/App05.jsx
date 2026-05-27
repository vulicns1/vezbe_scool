import { useState } from "react";

export default function App() {
  //[nazivStejta, setNazivStejta]
  //[ime stejta, set metoda sa kojom se apdejtuje stejt]
  const [data, setData] = useState("Initial value");
  const [dataArray, setDataArray] = useState(["item 1", "item 2", "item 3"]);

  // 1. nacin => const
  const updateState = (text) => {
    console.log("updateState");
    // setData("New state value");
    setData(text);

    // Update array
    const myArray = dataArray.slice(); // pravi se lokalna kopija niza, a slice metoda konvertuje state u niz
    myArray.push("New item"); // push metoda stavlja element na kraj niza
    console.log(myArray);
    setDataArray(myArray);

  };

  // 2. nacin => function
  function updateData() {
    console.log("updateData");
  }
  
  return (
    <>
    <input type="button" value="Update state" 
    onClick={() => updateState("Text from return")} />

    <h2>State string: {data}</h2>

    <ul>
      {dataArray.map((item, i) => {
        return (
          <li key={i}>{item}</li>
        );
      })}
    </ul>
      </>
    
  );
}

/*
function sum(number) {
  // return 5 + 5;
  return number + number;
}
sum(5); // 10
*/


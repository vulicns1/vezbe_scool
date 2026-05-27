import { useState } from "react";
import NewButton from "./components/NewButton";

export default function App() {
  const [data, setData] = useState("Initial value");
// 1. nacin
  const handleUpdateState = () => {
    console.log("handleUpdateState");
    setData("New text");
  };

  return (
    <>
    <NewButton 
    title={data}
    // handleState={handleUpdateState} => 1. nacin
    // 2. nacin
    // handleState={() => setData("Text from button")}
    // 3. nacin
    handleState={setData}
    />

      </>
 
  );
}




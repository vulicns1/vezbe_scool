import { useState } from "react";
import { Button, TextField } from "@mui/material"

export default function App() {
  const [value, setValue] = useState("");

  const handleClick = () => {
    console.log("handleClick");
  };
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Button
        onClick={handleClick}
        color="success"
        variant="contained">Click me</Button>
      <TextField
        label="Some text"
        variant="filled"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <h2>{value}</h2>
    </div>
  );
}



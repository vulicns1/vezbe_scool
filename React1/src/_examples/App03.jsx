import { useState } from "react";

export default function App() {
  const [data] = useState([
    {id: 1, name: "Foo", age: 10 },
    {id: 2, name: "Bar", age: 20 },
    {id: 3, name: "Baz", age: 30 },
    {id: 4, name: "FizBuz", age: 40 }

  ]);

  return (
    <table>
      <tbody>
        {data.map((item, i)=>{
          console.log(item, i);
          return(
            <tr key={i}>
              <td>Id: {item.id}</td>
              <td>Ime: {item.name}</td>
              <td>Godine: {item.age}</td>
            </tr>
          );

        })}
      </tbody>
    </table>
  );
}



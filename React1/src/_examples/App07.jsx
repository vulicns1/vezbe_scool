import { useState } from "react";
import Inventors from "./components/Inventors";

export default function App() {
  const [inventors] = useState([
    { first: "Albert", last: "Einstein", year: 1879, passed: 1955},
    { first: "Isaac", last: "Newton", year: 1643, passed: 1727},
    { first: "Galileo", last: "Galilei", year: 1564, passed: 1642},
    { first: "Marie", last: "Curie", year: 1867, passed: 1934},
    { first: "Johannes", last: "Kepler", year: 1571, passed: 1630},
    { first: "Nicolaus", last: "Copernicus", year: 1473, passed: 1543},
    { first: "Max", last: "Planck", year: 1858, passed: 1947},
    { first: "Ada", last: "Eloverace", year: 1815, passed: 1892},
    { first: "Hanna", last: "Hammarstrom", year: 1829, passed: 1909},
    { first: "Lise", last: "Meitner", year: 1878, passed: 1968},

  ]);

  const [isActive, setIsActive] = useState(true);

  const toggleClass = () => {
    console.log("toggleClass");
    setIsActive(!isActive);
  };

  return (
    <>
    
    <h2 className="title">Table data</h2>
    <h3
    style={{
      color: "#888",
      backgroundColor: "yellow",
      padding: "15px",
      border: "1px solid blue"
    }}
    >Inline css rules</h3>

    <div className={isActive ? "active" : ""}>Main heading</div>
    <input type="button"
     value="Toggle css class" onClick={toggleClass} />

    <table className="custom-table">
      <thead>
        <tr>
          <th>Ime</th>
          <th>Prezime</th>
          <th>Godina rodjenja</th>
          <th>Godina smrti</th>
        </tr>
      </thead>

      <tbody>
        {inventors.map((inventor, i) => {
          // console.log(inventor, i);
          return (
            <tr key={i}>
              <td>{inventor.first}</td>
              <td>{inventor.last}</td>
              <td>{inventor.year}</td>
              <td>{inventor.passed}</td>
            </tr>
          );
        })}
      </tbody>

    </table>

    <Inventors dataArray={inventors} />
    </>
 
  );
}

/*
1. Kreirati komponentru Inventors
2. proslediti komponenti Inventors state inventors preko propsa
3. U komponenti Inventors iscrtati istu tabelu
*/


import { useState } from "react";

export default function App() {
  const [students] = useState([
    { firstName: "Jovan", lastName: "Jovanovic", year: 2021, grade: 9 },
    { firstName: "Petar", lastName: "Petrovic", year: 2023, grade: 8 },
    { firstName: "Ana", lastName: "Markovic", year: 2025, grade: 10 }
  ]);

  return (
    <table>
        <thead>
            <tr>
                <th>Ime</th>
                <th>Prezime</th>
                <th>Godina upisa</th>
                <th>Ocena</th>
            </tr>
        </thead>

      <tbody>
        {students.map((student, i)=>{
          console.log(students, i);
          return(
            <tr key={i}>
              <td>{student.firstName}</td>
              <td>{student.lastName}</td>
              <td>{student.year}</td>
              <td>{student.grade}</td>
            </tr>
          );
        })}
      </tbody>
      </table>
    
  );
}



export default function Inventors(props) {
    console.log(props);
    
    return (
        <>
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
        {props.dataArray.map((inventor, i) => {
         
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
        </>

    )
}

// props.dataArray (Inventors komponenta) === inventors (App komponenta)
function App() {

  //var => function score
  var firstname = "Milan";
  var firstName = "Jovan";
  // console.log(firstName);


  //let (ES6 - 2015) => block scope
  let lastName = "Petrovic";
  lastName = "Jovanovic";
  // console.log(lastName);

  // var number = 1;
  let number = 1;
  console.log(number); // var => 1; let => 1
  if(true) {
    // var number = 10;
    let number = 10;
    console.log(number); // var => 10; let => 10
  }
  console.log(number); // var => 10; let => 1


  //const
  const name = "Milan";
  name = "Jovan";  // Error

  console.log(name);

  return (
    <>
      <h1>Hello from App</h1>
    </>
  )
}

export default App

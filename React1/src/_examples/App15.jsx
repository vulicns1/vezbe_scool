import { useState, useEffect } from "react";
import axios from "axios";
import Loader from "./components/Loader";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    getTodos();
  }, []);

  const getTodos = async () => {
    console.log("getTodos");
    const url = "https://jsonplaceholder.typicode.com/todos"

    const response = await axios.get(url);
    console.log(response);
    setTodos(response.data);
    setLoading(false);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <div>
        {todos.map((todo) => {
          return (
            <div key={todo.id}>
              <h2>{todo.title}</h2>
              <p
              className={todo.completed ? 'success' : 'error'}
              >Zavrsen: 
                {todo.completed ? 
                <span style={{ color: 'green'}}>DA</span> : 
                <span style={{ color: 'red' }}>NE</span>
                }
                </p>
            </div>
          );

        })}
      </div>
    </>
  );
}



// https://jsonplaceholder.typicode.com/todos
// 1. Dohvatiti podatke sa url-a koristeci fetch ili axios
// 2. Prikazati title i completed (ternary operator)
// 3. Dodati Loader komponentu

/*
1. nacin (ternary operator)
uslov ? true : false
{filteredUsers.length === 0 ? <p>No users found</p> : null}

2. nacin (and)
{filteredUsers.length === 0 && <p>No users found</p>}
*/
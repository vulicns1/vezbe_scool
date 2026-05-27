import { useState, useEffect } from "react";
import axios from "axios";
import Loader from "./components/Loader";


export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Poziva se samo jednom, on dohvata podatke
  useEffect(() => {
    console.log("useEffect");
    getUsers();
  }, []);

  // Poziva se kada dodju podaci (users) i na svaku promenu input-a
  useEffect(() => {
    console.log(search);
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );

    console.log(result);
    setFilteredUsers(result);
  }, [users, search]);


  const getUsers = async () => {
    console.log("getUsers");
    const url = "https://jsonplaceholder.typicode.com/users";

    const response = await axios.get(url);
    console.log(response);
    setUsers(response.data);
    setLoading(false);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <h1>Korisnici</h1>

      <input type="text" placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)} />

      {filteredUsers.length === 0 &&
        <p>No users found</p>
      }

      <div>
        {filteredUsers.map((user) => {
          return (
            <div key={user.id} style={{ border: '1px solid red', marginBottom: '15px' }}>
              <p>Ime: {user.name}</p>
              <p>Email: {user.email}</p>
              <p>Grad: {user.address.city}</p>
              <p>Ulica: {user.address.street}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}



// https://jsonplaceholder.typicode.com/users
// 1. Dohvatiti podatke sa url-a koristeci fetch ili axios
// 2. Prikazati name, email, city, street
// 3. Dodati Loader komponentu

/*
1. nacin (ternary operator)
uslov ? true : false
{filteredUsers.length === 0 ? <p>No users found</p> : null}

2. nacin (and)
{filteredUsers.length === 0 && <p>No users found</p>}
*/
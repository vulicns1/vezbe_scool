import axios from "axios";
import { useState, useEffect } from "react";
import Loader from "./components/Loader";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    const url = "https://raw.githubusercontent.com/nkezic/f1/refs/heads/main/Users.json";

    const response = await axios.get(url);
    setUsers(response.data);
    setLoading(false);
    console.log(response);
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container">
      <h1>Users</h1>
      <div className="card-container">
        {users.map((user) => {
          return (
            <div key={user.id} className="card">
              <p><b>{user.first_name}</b></p>
              <p>{user.email}</p>
              <img src={user.avatar} alt="slika" />

            </div>
          );

        })}
      </div>
    </div>
  );
}




// https://raw.githubusercontent.com/nkezic/f1/refs/heads/main/Users.json
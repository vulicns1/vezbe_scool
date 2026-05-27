import axios from "axios";
import { useState, useEffect } from "react";
import Loader from "./components/Loader";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [number, setNumber] = useState(0);

  // useEffect se poziva nakon prvog rendera
  // useEffect ima drugi opcioni parametar koji nije obavezan
  // i on se dodaje ukoliko ne zelimo da se stalno pokrece useEffect
  // Ukoliko stavimo prazan niz to znaci da ce useEffect biti pozvan samo jednom
  useEffect(() => {
    console.log("useEffect");
    getPosts();
  }, []);
  
  // useEffect se pokrece tj izvrsava svaki put kada se promeni vrednost number state-a
  useEffect(() => {
    console.log("useEffect 2 ", number);
  }, [number]);

  const getPosts = async () => {
    console.log("getPosts");
    const url = "https://jsonplaceholder.typicode.com/posts";

    // 1. nacin fetch/async/await
    /* const response = await fetch(url);
     const data = await response.json();
     setPosts(data);
     setLoading(false); 
 
     console.log(data); */

    // 2.nacin: axios/async/await
    const response = await axios.get(url);
    console.log(response.data);
    setPosts(response.data);
    setLoading(false);
  };

  const incrementNumber = () => {
    console.log("incrementNumber");
    setNumber(number + 1);
  };

  console.log("App komponenta ", posts);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <h2>List of posts</h2>

      <input type="button" value="Increment" onClick={incrementNumber} />
      <h2>Vrednost broja: {number}</h2>

      {posts.map((post) => {
        // console.log(post);
        return (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        );
      })}
    </>

  );
}

// https://jsonplaceholder.typicode.com/posts

// Prikazati posts state
// Unutar h3 prikazati title, a unutar p prikazati body
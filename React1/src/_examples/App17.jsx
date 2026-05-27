import axios from "axios";
import { useState, useEffect } from "react";
import Loader from "./components/Loader";


export default function App() {

  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    getQuote();
  }, []);

  const getQuote = async () => {
    const url = "https://dummyjson.com/quotes/random";
    const response = await axios.get(url);
    setQuote(response.data);
    setLoading(false);
  }

  if (loading) {
    return
    <Loader />;
  }


  return (
    <>

      <h2>Random quote</h2>

      <blockquote>"{quote.quote}"</blockquote>
      <p>{quote.author}</p>

      <div>
        <input type="button" value="New quote" onClick={getQuote} />
      </div>

      {/*
       <p><b>Autor:</b>{quote.author}</p>
       <p><b>Citat:</b>{quote.quote}</p> 
      */}
    </>
  );
}

// https://dummyjson.com/quotes/random
// Dohvatiti podatke sa url
// Prikazati autora i citata
// Prikazati Loader
// Dodati dugme i na njegov klik dohvatiti novi citat


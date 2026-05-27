import axios from "axios";
import { useState, useEffect } from "react";
import Loader from "./components/Loader";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [filteredCounries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCountries();
  }, []);

  useEffect(() => {
    // Kopiramo niz(countries) u novi niz, da bi inicijalno videli sve podatke
    let result = countries;

    // Pretraga prema nazivu zemlje ili prema glavnom gradu
    if (search !== "") {
      result = result.filter((item) => {
        return (
          item.name.toLowerCase().includes(search.toLocaleLowerCase()) ||
          item.capital.toLowerCase().includes(search.toLowerCase())
        );
      })
    }

    //Filtriranje prema kontinentu
    if (filter !== "") {
      result = result.filter((item) => {
        return (item.region === filter);

      })
    }
    setFilteredCountries(result);
  }, [countries, search, filter]);

  const getCountries = async () => {
    console.log("getCountries");
    const url = "https://raw.githubusercontent.com/iamspruce/search-filter-painate-reactjs/main/data/countries.json";
    const response = await axios.get(url);
    console.log(response);
    // Konvertuju se objekti u niz sa metodom Object.values
    setCountries(Object.values(response.data));
    setLoading(false);
  };

  if (loading) {
    return <Loader />;
  }

  const regions = [];
  for (let i = 0; i < countries.length; i++) {
    const region = countries[i].region; // Afrika,Azija,Evropa...
    if (!regions.includes(region)) {
      regions.push(region);
    }
  }

  console.log(regions);

  return (
    <div className="container">
      <div className="header">
        <input
          type="text"
          placeholder="Search for..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">Filter By Region</option>
          {regions.map((region) => {
            return (
              <option value={region} key={region}>{region}</option>
            )
          })}
        </select>

        {filteredCounries.length === 0 &&
          <p>No country found</p>
        }
      </div>

      <div className="card-container">
        {filteredCounries.map((country) => {
          return (
            <div key={country.name} className="card">
              <img src={country.flag.large} alt={country.name} />
              <h2>{country.name}</h2>
              <p><b>Population:</b> {country.population}</p>
              <p><b>Region:</b> {country.region}</p>
              <p><b>Capital:</b> {country.capital}</p>
            </div>

          )

        })}
      </div>

    </div>
  );
}

// https://raw.githubusercontent.com/iamspruce/search-filter-painate-reactjs/main/data/countries.json



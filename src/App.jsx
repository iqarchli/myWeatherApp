import { useState } from 'react'
import WeatherWidget from './weather'
import './App.css'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

function App() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [cities, setCities] = useState([
    { name: "Berlin", lat: 52.52, lon: 13.41 },
    { name: "Madrid", lat: 40.4168, lon: -3.7038 },
    { name: "Tokyo", lat: 35.67, lon: 139.65 }
  ]);

  function addCity(city) {
  setCities([
    ...cities,
    {
      name: city.name,
      lat: city.latitude,
      lon: city.longitude
    }
  ]);

  setQuery("");
  setSuggestions([]);
}

   function removeCity(indexToRemove) {
    setCities(cities.filter((_, i) => i !== indexToRemove));
  }

  async function handleSearch(value) {
  setQuery(value);

  if (value.length < 3) {
    setSuggestions([]);
    return;
  }

  setLoading(true);

  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=5`
  );

  const data = await res.json();

  setSuggestions(data.results || []);
  setLoading(false);
}

  async function searchCity(e) {
    e.preventDefault();

    if (!query) return;

    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=1`
    );

    const data = await res.json();

    if (!data.results?.length) {
      alert("City not found");
   
      return;
    }

    const city = data.results[0];

    setCities([
      ...cities,
      {
        name: city.name,
        lat: city.latitude,
        lon: city.longitude
      }
    ]);

    setQuery("");
  }

  return (
    <>
    <div className="app">
   {/* SEARCH */}
      <form onSubmit={searchCity} className="search">
        <input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search city..."
        />
        <button className="closeSearch">×</button>
       
       {suggestions.length > 0 && (
          
    <div className="suggestions">
      
      {suggestions.map((s, i) => (
        <div
          key={i}
          className="suggestion"
          onClick={() => addCity(s)}
        >
          {s.name}, {s.country}
        </div>
      ))}
    </div>
  )}
      </form>
      
    </div>
      
      
        
     {/* WIDGETS */}
      <div className="app">
        {cities.map((c, i) => (
          <WeatherWidget
            key={i}
            city={c.name}
            lat={c.lat}
            lon={c.lon}
            onRemove={() => removeCity(i)}
          />
        ))}
      
      </div>
      
  
      
    </>
  )
}

export default App

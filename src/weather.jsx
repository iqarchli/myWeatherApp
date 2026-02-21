import { useState } from 'react'
import './App.css'
import React, { useEffect } from 'react'

function WeatherWidget({ city, lat, lon, onRemove}) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    )
      .then(res => res.json())
      .then(data => setWeather(data.current_weather));
  }, []);

  if (!weather) return <div>Loading {city}...</div>;

  return (
    <div className="widget">
      <h3>{city}</h3>
      <p>{weather.temperature}°C</p>
      <p>Wind: {weather.windspeed} km/h</p>
       <button className="close" onClick={onRemove}>×</button>
    </div>
  );
}


export default WeatherWidget

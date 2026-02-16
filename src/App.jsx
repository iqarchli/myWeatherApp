import { useState } from 'react'
import WeatherWidget from './weather'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="app">
        <>
      
      <WeatherWidget city="Paris" lat={48.85} lon={2.35} />
      <WeatherWidget city="Madrid" lat={40.4168} lon={-3.7038} />
      <WeatherWidget city="Berlin" lat={52.52} lon={13.41} />
      <WeatherWidget city="Paris" lat={48.85} lon={2.35} />
      <WeatherWidget city="Madrid" lat={40.4168} lon={-3.7038} />
      <WeatherWidget city="Paris" lat={48.85} lon={2.35} />
      
       </>
         <>
      
      <WeatherWidget city="Paris" lat={48.85} lon={2.35} />
      <WeatherWidget city="Madrid" lat={40.4168} lon={-3.7038} />
      <WeatherWidget city="Berlin" lat={52.52} lon={13.41} />
      <WeatherWidget city="Paris" lat={48.85} lon={2.35} />
      <WeatherWidget city="Madrid" lat={40.4168} lon={-3.7038} />
      
      
       </>
       
      </div>
      
  
      
    </>
  )
}

export default App

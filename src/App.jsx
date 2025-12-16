import React, { useState } from 'react'
import WeatherCard from './components/WeatherCard'
import SearchBar from './components/SearchBar'
import HourlyForecast from './components/HourlyForecast'
import DailyForecast from './components/DailyForecast'
import Loader from './components/Loader';
import { getWeatherByCity } from './services/weatherService'

export default function App() {

  const [current , setCurrent] = useState(null);
  const [forecast , setForecast] = useState(null);
  const [loading , setLoading] = useState(false);
  const [error , setError] =  useState("");

  async function handleSearch(city) {
    setLoading(true);
    setError("");

    try {
      const weatherData = await getWeatherByCity(city);
      setCurrent(weatherData);

      // const { lat, lon } = weatherData.coord;
      // const forecastData = await getForecast(lat , lon);
      // setForecast(forecastData);

    } catch (error) {
      setError(error.message);
    }
    setLoading(false);
  }
  return (
    // <div className='min-h-screen dark:bg-gray-800 dark:text-white p-6'>
     <div className="min-h-screen bg-linear-to-br from-gray-800 to-indigo-900 p-6">
      <h1 className='text-center text-4xl text-white font-bold mb-8'>
        Application Météo
      </h1>

        <SearchBar onSearch={handleSearch}/>
        {loading && <Loader/>}

        {error && <p>{error}</p>}

        {current && <WeatherCard data={current} />}

        {/* {forecast && (
          <>
            <HourlyForecast data={forecast.hourly} />
            <DailyForecast data={forecast.daily} />
          </>
        )} */}
    </div>
  )
}

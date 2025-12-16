import React from 'react'

export default function WeatherCard( { data } ) {
    
    if (!data || !data.weather || data.weather.length === 0) {
        return null; 
    }
    
    const weather = data.weather[0].description;

  return (
    <div className='bg-white/20 backdrop:blur-lg p-6 rounded-2xl 
    shadow-xl text-center text-white max-w-sm mx-auto mt-6'>
        <h2 className='text-2xl font-bold'>
            {data.name}
        </h2>

        <img 
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
        className='mx-auto'
        />

        <p className='text-5xl font-bold'>{Math.round(data.main.temp)} °C</p>
        <p className='capitalize'>{data.weather[0].description}</p>

        <div className='mt-4 flex justify-around text-sm opacity-90'>
            <div>Humidit: {data.main.humidity} % </div>
            <div>Vent : {data.wind.speed} m/s</div>
        </div>
    </div>
  )
}

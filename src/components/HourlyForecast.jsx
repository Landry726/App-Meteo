import React from 'react'

export default function HourlyForecast({ data  }) {
  const hours = data.slice(0, 12);
    return (
    <div className='mt-10 bg-white/20 backdrop:blur-lg p-4 rounded-2xl text-white shadow-lg'>
      <h3 className='text-lg font-semibold mb-4'>Prévisions horaire</h3>

      <div className='flex gap-4 overflow-x-auto scrollbar-none'>
        {hours.map((hour, index)=> (
            <div key={index} className='flex flex-col items-center min-w-20 p-2 bg-white/10 rounded-xl'>

                <p className='text-sm'>
                    {new Date(hour.dt * 1000).getHours()}h
                </p>

                 <img
                    src={`https://openweathermap.org/img/wn/${hour.weather[0].icon}.png`}
                    alt=""
                />

                <p className='font-bold'>{Math.round(hour.temp)}°C</p>

                <p className='text-xs opacity-80'>
                    Vent: {hour.wind_speed} m/s
                </p>

                <p className='text-xs opacity-80'>
                    PLuie : {Math.round(hour.pop * 100)} %
                </p>

            </div>
        ))
        }
      </div>
    </div>
  );
}

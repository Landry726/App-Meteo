export default function DailyForecast({ data }) {
  const days = data.slice(0, 7);
  const weekDays = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

  return (
    <div className="mt-10 bg-white/20 backdrop-blur-lg p-4 rounded-2xl text-white shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Prévisions 7 jours</h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
        {days.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const weekday = weekDays[date.getDay()];

          return (
            <div key={index} className="text-center bg-white/10 p-4 rounded-xl">
              <p className="font-semibold">{weekday}</p>

              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                alt=""
                className="mx-auto"
              />

              <p className="font-bold">{Math.round(day.temp.day)}°C</p>

              <p className="text-sm opacity-80 capitalize">
                {day.weather[0].description}
              </p>

              <p className="text-xs opacity-80">
                Vent: {day.wind_speed} m/s
              </p>

              <p className="text-xs opacity-80">
                Pluie: {Math.round(day.pop * 100)}%
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

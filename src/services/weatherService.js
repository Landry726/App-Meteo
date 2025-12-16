const API_KEY = "5cb23287cbec53d6cb851d03173d34fc"

//Meteo actuelle
export async function getWeatherByCity(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`
    const reponse = await fetch(url);
    
    if(!reponse.ok){
        throw new Error ("Ville introuvable");  
    }

    return reponse.json();
}

//Prevision horaire et 7 jours
// export async function getForecast(lat, lon) {
//     const url = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,alerts&units=metric&lang=fr&appid=${API_KEY}`;
//     const response = await fetch(url);

//     if (!response.ok) {
//         throw new Error("Erreur prévisions");
//     }

//     return response.json();
// }


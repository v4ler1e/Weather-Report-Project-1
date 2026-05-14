const apiUrl = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=59.4373&lon=24.7450";

async function getWeather() {
    const response = await fetch(apiUrl, {
        headers: {
            "User-Agent": "student-weather-app (valeria.motorenko@techno.ee)"
        }
    });

    const data = await response.json();
    const timeseries = data.properties.timeseries;
    
    const weatherDiv = document.getElementById("weather");

    // чистим содержимое перед добавлением новых данных
    weatherDiv.innerHTML = "";
    
    for (let i = 0; i < 5; i++) {
        const time = timeseries[i].time;
        const temperature =
            timeseries[i].data.instant.details.air_temperature;
        
        const line = document.createElement("div");
        line.textContent = `${time} ${temperature}C`;
        
        weatherDiv.appendChild(line);
    }
}

getWeather();
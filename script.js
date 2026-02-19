const apiKey = "09cc5480880fb6b90d1797298f6d0497";

async function getWeather(cityName=null) {
    const city = cityName || document.getElementById("cityInput").value;
    if(!city) return;

    const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const currentData = await currentRes.json();
    console.log('Weather API response:', currentData);

    if(currentData.cod !== 200){
        alert(currentData.message || "City not found!");
        return;
    }

    document.getElementById("cityName").textContent =
        currentData.name + ", " + currentData.sys.country;
    document.getElementById("date").textContent = new Date().toDateString();
    document.getElementById("temperature").textContent =
        Math.round(currentData.main.temp) + "°C";
    document.getElementById("description").textContent =
        currentData.weather[0].description;
    document.getElementById("humidity").textContent =
        "Humidity: " + currentData.main.humidity + "%";
    document.getElementById("wind").textContent =
        "Wind: " + currentData.wind.speed + " m/s";

    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${currentData.weather[0].icon}@2x.png`;

    document.getElementById("weatherCard").style.display = "block";

    getForecast(city);
}

async function getForecast(city){
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    console.log('Forecast API response:', data);

    if(data.cod !== "200"){
        alert(data.message || "Error fetching forecast!");
        return;
    }

    const forecastContainer = document.getElementById("forecast");
    forecastContainer.innerHTML = "";
    document.getElementById("forecastTitle").style.display="block";

    const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    daily.slice(0,5).forEach(day=>{
        const div = document.createElement("div");
        div.className="forecast-card";
        div.innerHTML=`
            <p>${new Date(day.dt_txt).toLocaleDateString()}</p>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
            <p>${Math.round(day.main.temp)}°C</p>
        `;
        forecastContainer.appendChild(div);
    });
}

function getLocationWeather(){
    navigator.geolocation.getCurrentPosition(async position=>{
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );
        const data = await res.json();
        if(data.cod !== 200){
            alert(data.message || "Error getting location weather!");
            return;
        }
        getWeather(data.name);
    });
}
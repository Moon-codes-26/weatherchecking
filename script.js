const apiKey = "60669b44a71222624a8098d1e4a3df9d";

async function getWeather() {

    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const cityElement = document.getElementById("city");
    const tempElement = document.getElementById("temp");
    const conditionElement = document.getElementById("condition");
    const humidityElement = document.getElementById("humidity");
    const windElement = document.getElementById("wind");
    const iconElement = document.getElementById("weatherIcon");

    cityElement.innerHTML = "Loading...";
    tempElement.innerHTML = "--°C";

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();
console.log(data);
        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        cityElement.innerHTML = `📍 ${data.name}`;

        tempElement.innerHTML =
            `${Math.round(data.main.temp)}°C`;

        conditionElement.innerHTML =
            `☁ ${data.weather[0].description}`;

        humidityElement.innerHTML =
            `💧 Humidity: ${data.main.humidity}%`;

        windElement.innerHTML =
            `🌬 Wind: ${data.wind.speed} km/h`;

        const iconCode = data.weather[0].icon;

        iconElement.src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        iconElement.style.display = "block";

    }
    catch (error) {
alert (error.message);
console.log(error);
        cityElement.innerHTML = "City not found";
        tempElement.innerHTML = "--°C";

        conditionElement.innerHTML =
            "Try another city";

        humidityElement.innerHTML =
            "💧 Humidity: --";

        windElement.innerHTML =
            "🌬 Wind: --";

        iconElement.style.display = "none";

        console.error(error);
    }
}

document
.getElementById("cityInput")
.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});
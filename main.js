const apiKey = "b869e74af6654d3976e1d05b8d584eed";

const input = document.getElementById("city-input");
const btn = document.getElementById("search-btn");
const info = document.getElementById("weather-info");

btn.addEventListener("click", getWeather);

function getWeather() {

    const city = input.value.trim();

    if (city === "") {
        info.innerHTML = "⚠️ Please enter a city name.";
        return;
    }

    const url = 
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            console.log(data); // <-- Important (for checking error)

            if (data.cod == "404") {
                info.innerHTML = "❌ City not found. Try again.";
                return;
            }

            if (data.cod == "401") {
                info.innerHTML = "❌ Invalid API Key.";
                return;
            }

            info.innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <p>🌡️ Temperature: ${data.main.temp} °C</p>
                <p>☁️ Weather: ${data.weather[0].description}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
            `;
        })
        .catch(error => {
            console.log(error);
            info.innerHTML = "⚠️ Network error.";
        });
}
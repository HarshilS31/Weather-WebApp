const btn = document.getElementById("weatherbtn");
const cityInput = document.getElementById("cityInput");
const weatherDiv = document.getElementById("weatherResult");
const supportedCities = ["delhi", "mumbai", "bangalore", "chennai", "kolkata", "hyderabad", "pune", "ahmedabad", "jaipur", "lucknow"];

btn.addEventListener('click', () => {
    const input = cityInput.value.trim();
    if (input === "") {
        weatherDiv.innerHTML = `<p style="color:red;">❌ Please enter a city name.</p>`;
        return;
    }
    const cityKey = input.toLowerCase();
    if (!supportedCities.includes(cityKey)) {
        weatherDiv.innerHTML = `<p style="color:red;">❌ ${input}'s Data not available. Try: ${supportedCities.join(", ")}</p>`;
        return;
    }
    weatherDiv.innerHTML = `<p>⏳ Fetching weather for ${input}...</p>`;

    const apiKey = '1ec3508d84bbe505af5dd86d1848c861';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found or API issue");
            }
            return response.json();
        })
        .then(data => {
            weatherDiv.innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <p>🌡️ Temperature: ${data.main.temp}°C</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>🌤️ Condition: ${data.weather[0].description}</p>
            `;
        })
        .catch(error => {
            weatherDiv.innerHTML = `<p style="color:red;">❌ Could not fetch weather. Try again later.</p>`;
            console.error("Fetch error:", error);
        });
});
// Live Weather — Workshop 5 mini-project (starter)
// Uses weather.js from Workshop 3 (describeWeather, getAdvice, buildWeatherUrl).
const cities = [
  { name: "Skopje", lat: 41.99, lon: 21.43 },
  { name: "Ohrid", lat: 41.12, lon: 20.8 },
  { name: "Bitola", lat: 41.03, lon: 21.33 },
  { name: "Tetovo", lat: 42.01, lon: 20.97 },
];

const citySelect = document.getElementById("citySelect");
const statusText = document.getElementById("status");
const forecast = document.getElementById("forecast");

const currentTemp = document.getElementById("currentTemp");
const currentText = document.getElementById("currentText");

// City dropdown — same as Workshop 4 (done for you)
for (const city of cities) {
  const option = document.createElement("option");
  option.textContent = city.name;
  citySelect.append(option);
}

// The fetch recipe: 1. fetch the URL  2. read the JSON  3. show the data
async function loadWeather() {
  const city = cities[citySelect.selectedIndex];
  statusText.textContent = "Loading…";

  const response = await fetch(buildWeatherUrl(city.lat, city.lon));
  const data = await response.json();
  console.log(data); // open the console and explore the data first!

  statusText.textContent = "";
  document.getElementById("cityName").textContent = city.name;

  // TODO 1: show the current temperature: data.current.temperature_2m  → #currentTemp (add "°C")
  currentTemp.textContent = `${data.current.temperature_2m}°C`;
  // TODO 2: show the description and advice: describeWeather(data.current.weather_code) and
  //         getAdvice(data.current.temperature_2m) → #currentText
  currentText.textContent = `${describeWeather(data.current.weather_code)} - ${getAdvice(data.current.temperature_2m)}`;

  // TODO 3: show the 5-day forecast like in Workshop 4, but with the API's arrays:
  //         data.daily.time[i], data.daily.weather_code[i],
  //         data.daily.temperature_2m_max[i], data.daily.temperature_2m_min[i]

  forecast.innerHTML = "";
  for (let i = 0; i < data.daily.time.length; i++) {
    const newLi = document.createElement("li");

    const day = data.daily.time[i];
    const temp_min = data.daily.temperature_2m_min[i];
    const temp_max = data.daily.temperature_2m_max[i];
    const code = describeWeather(data.daily.weather_code[i]);

    newLi.textContent = `${day}: ${temp_min}/${temp_max} - ${code}`;

    forecast.append(newLi);
  }
}

document.getElementById("loadButton").addEventListener("click", loadWeather);

// Extensions: load the weather for the first city when the page opens;
loadWeather();
//             show the day name instead of the date (new Date(text).toLocaleDateString("en", { weekday: "short" })).

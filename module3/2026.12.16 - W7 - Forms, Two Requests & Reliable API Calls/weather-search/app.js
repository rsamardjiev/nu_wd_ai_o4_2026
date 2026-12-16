// Weather Search — Workshop 7 mini-project (starter)
// The user types ANY city. Two requests: 1) city name → coordinates  2) coordinates → weather.
const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const statusText = document.getElementById("status");
const forecast = document.getElementById("forecast");

function showWeather(placeName, data) {
  document.getElementById("cityName").textContent = placeName;
  document.getElementById("currentTemp").textContent = `${data.current.temperature_2m}°C`;
  document.getElementById("currentText").textContent =
    `${describeWeather(data.current.weather_code)}. ${getAdvice(data.current.temperature_2m)}`;
  forecast.innerHTML = "";
  for (let i = 0; i < data.daily.time.length; i++) {
    const item = document.createElement("li");
    item.textContent = `${data.daily.time[i]} — ${describeWeather(data.daily.weather_code[i])} — ` +
      `${data.daily.temperature_2m_max[i]}° / ${data.daily.temperature_2m_min[i]}°`;
    forecast.append(item);
  }
}

// Request 1: city name → the first place found (or null)
async function findCity(name) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`;
  const response = await fetch(url);
  // TODO 3: if (!response.ok) → throw new Error(`Request failed: ${response.status}`);
  const data = await response.json();
  // TODO 4: no results? (data.results is missing or empty) → return null
  return data.results[0];   // { name, latitude, longitude, country, ... }
}

// Request 2: coordinates → weather (buildWeatherUrl is in weather.js)
async function loadWeather(lat, lon) {
  const response = await fetch(buildWeatherUrl(lat, lon));
  // TODO 3 (again): check response.ok
  return await response.json();
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const name = cityInput.value.trim();

  // TODO 1: validation — empty name → "Please type a city."; a name with digits (/\d/.test(name)) → "A city name has no numbers."
  //         show the message in statusText and stop with return.

  statusText.textContent = "Loading…";
  // TODO 2: wrap everything below in try { … } catch (error) { … }
  //   in catch: console.error(error); statusText.textContent = "Live weather is unavailable — showing sample data.";
  //             showWeather("Sample city", SAMPLE_WEATHER);
  const place = await findCity(name);
  // TODO 5: if place is null → statusText.textContent = `No city called "${name}" found.` and return
  const data = await loadWeather(place.latitude, place.longitude);
  statusText.textContent = "";
  showWeather(`${place.name}, ${place.country}`, data);
});

// Extensions: remember the last search with localStorage; a °C / °F switch using celsiusToFahrenheit().

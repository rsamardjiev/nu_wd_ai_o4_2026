// Forecast Board — Workshop 4 mini-project (starter)
const citySelect = document.getElementById("citySelect");
const cityInfo = document.getElementById("cityInfo");
const forecast = document.getElementById("forecast");

// PART A — build the city dropdown from the cities array
// TODO 1: loop over cities with for...of. For each city:
//         create an <option>, set option.textContent = city.name, append it to citySelect.

// TODO 2: when the selection changes, find the city and show its coordinates:
citySelect.addEventListener("change", function () {
  const city = cities[citySelect.selectedIndex];   // the selected object
  // cityInfo.innerText = `${city.name}: latitude ${city.lat}, longitude ${city.lon}`;
});

// PART B — show the 5-day forecast
function showForecast() {
  forecast.innerHTML = "";               // 1. clear
  // TODO 3: classic for loop: for (let i = 0; i < days.length; i++) { ... }
  //   create an <li> with textContent like "Mon — ☀️ Clear sky — 18° / 8°"
  //   (use days[i], describeWeather(codes[i]), maxTemps[i], minTemps[i]) and append it.
}

showForecast();

// Extensions:
//  - find the hottest day (loop and remember the biggest maxTemps[i]) and show it in #extra
//  - show the average maximum temperature

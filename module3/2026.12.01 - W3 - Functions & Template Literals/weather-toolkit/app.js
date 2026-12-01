// app.js — Workshop 3 mini-project (starter): the page uses the functions from weather.js
const tempInput = document.getElementById("tempInput");
const codeInput = document.getElementById("codeInput");
const summary = document.getElementById("summary");

document.getElementById("showButton").addEventListener("click", function () {
  const temp = Number(tempInput.value);
  const code = Number(codeInput.value);

  // TODO 4: show ONE sentence built with a template literal, for example:
  //   "18°C (64.4°F) — ☀️ Clear sky. Nice. A light jacket is enough."
  //   summary.innerText = `${temp}°C (${celsiusToFahrenheit(temp)}°F) — ...`;
});

// TODO 5: show the Skopje weather URL in #url (Skopje: latitude 41.99, longitude 21.43)
//   document.getElementById("url").innerText = buildWeatherUrl(41.99, 21.43);

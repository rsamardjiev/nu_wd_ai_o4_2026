// weather.js — Workshop 3 solution (reused in Workshops 4, 5 and 7)
function celsiusToFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

function getAdvice(temp) {
  if (temp < 0) {
    return "Freezing! Hat, gloves and a warm coat.";
  } else if (temp < 15) {
    return "Cold. Wear a warm jacket.";
  } else if (temp < 25) {
    return "Nice. A light jacket is enough.";
  }
  return "Hot! T-shirt, water and sun cream.";
}

function describeWeather(code) {
  if (code === 0) return "☀️ Clear sky";
  if (code <= 3) return "⛅ Partly cloudy";
  if (code <= 48) return "🌫️ Fog";
  if (code <= 67) return "🌧️ Rain";
  if (code <= 77) return "❄️ Snow";
  if (code <= 82) return "🌦️ Rain showers";
  if (code <= 86) return "🌨️ Snow showers";
  return "⛈️ Thunderstorm";
}

function buildWeatherUrl(lat, lon) {
  return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
}

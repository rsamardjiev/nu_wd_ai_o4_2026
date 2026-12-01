// weather.js — Workshop 3 mini-project: your weather functions (starter)
// Each function does ONE job and RETURNS its result. Try each one in the console!

// Done for you:
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

// TODO 1: getAdvice(temp) — move your Workshop 2 if / else here, but RETURN the text instead of showing it.
//   below 0 → "Freezing! Hat, gloves and a warm coat."   0–14 → "Cold. Wear a warm jacket."
//   15–24 → "Nice. A light jacket is enough."            25+ → "Hot! T-shirt, water and sun cream."
function getAdvice(temp) {
  if (temp < 0) {
    return `Freezing! Hat, gloves and a warm coat.`;
  } else if (temp <= 14) {
    return "Cold. Wear a warm jacket.";
  } else if (temp <= 24) {
    return "Nice. A light jacket is enough.";
  } else {
    return "Hot! T-shirt, water and sun cream.";
  }
}

// TODO 2: describeWeather(code) — return a short description with an emoji:
//   0 → "☀️ Clear sky"   1–3 → "⛅ Partly cloudy"   45–48 → "🌫️ Fog"   51–67 → "🌧️ Rain"
//   71–77 → "❄️ Snow"    80–82 → "🌦️ Rain showers"   85–86 → "🌨️ Snow showers"   95+ → "⛈️ Thunderstorm"
function describeWeather(code) {
  //  0 → "☀️ Clear sky
  if (code === 0) {
    return "☀️ Clear sky";
  }
  // 1–3 → "⛅ Partly cloudy"
  if (code >= 1 && code <= 3) {
    return "⛅ Partly cloudy";
  }
  // 45–48 → "🌫️ Fog"
  if (code >= 45 && code <= 48) {
    return "🌫️ Fog";
  }
  // 51–67 → "🌧️ Rain"
  if (code >= 51 && code <= 67) {
    return "🌧️ Rain";
  }
  // 71–77 → "❄️ Snow"
  if (code >= 71 && code <= 77) {
    return "❄️ Snow";
  }
  // 85–86 → "🌨️ Snow showers"
  if (code >= 85 && code <= 86) {
    return "🌨️ Snow showers";
  }
  // 95+ → "⛈️ Thunderstorm"
  if (code >= 95) {
    return "⛈️ Thunderstorm";
  }

  return "Unknown code detected";
}

// TODO 3: buildWeatherUrl(lat, lon) — return the weather API address for a place, using a template literal:
//   `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`
// We will fetch this URL in Workshop 5.
function buildWeatherUrl(lat, lon) {
  return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
}

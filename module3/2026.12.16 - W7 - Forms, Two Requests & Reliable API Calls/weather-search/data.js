// data.js — SAMPLE_WEATHER: shown (with a note) when the live API is not available.
// Same shape as the real Open-Meteo answer.
const SAMPLE_WEATHER = {
  "latitude": 42.0,
  "longitude": 21.4375,
  "timezone": "Europe/Skopje",
  "current": {
    "time": "2026-11-17T09:00",
    "interval": 900,
    "temperature_2m": 7.4,
    "weather_code": 3
  },
  "daily_units": {
    "time": "iso8601",
    "weather_code": "wmo code",
    "temperature_2m_max": "°C",
    "temperature_2m_min": "°C"
  },
  "daily": {
    "time": [
      "2026-11-17",
      "2026-11-18",
      "2026-11-19",
      "2026-11-20",
      "2026-11-21"
    ],
    "weather_code": [
      3,
      61,
      63,
      2,
      0
    ],
    "temperature_2m_max": [
      11.2,
      9.8,
      8.1,
      10.5,
      12.9
    ],
    "temperature_2m_min": [
      2.1,
      4.0,
      3.6,
      1.2,
      -0.4
    ]
  }
};

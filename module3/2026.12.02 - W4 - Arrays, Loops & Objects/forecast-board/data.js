// data.js — sample data (made up). In Workshop 5 the forecast comes from the weather API
// in exactly this shape: one array per value, matched by index.

// An array of OBJECTS: each city has a name, a latitude and a longitude
const cities = [
  { name: "Skopje", lat: 41.99, lon: 21.43 },
  { name: "Ohrid", lat: 41.12, lon: 20.8 },
  { name: "Bitola", lat: 41.03, lon: 21.33 },
  { name: "Tetovo", lat: 42.01, lon: 20.97 },
];

// Parallel ARRAYS: days[0] goes with maxTemps[0], minTemps[0] and codes[0]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const maxTemps = [18, 21, 16, 12, 19];
const minTemps = [8, 10, 9, 5, 7];
const codes = [0, 2, 61, 63, 1];

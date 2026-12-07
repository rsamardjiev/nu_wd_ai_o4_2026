{
  //   const city = {
  //     name: "Bitola",
  //     population: 100000,
  //   };
  //   console.log(city.name); // Bitola
  //   console.log(city["name"]); // Bitola
  //   const property = "population";
  //   console.log(city[property]); // 100000
  //   const myNewElement = document.createElement("div");
  //   myNewElement.textContent = "This is div from JS";
  //   // document.getElementById("userCard").append(myNewElement);
  //   // document.getElementById("userCard").prepend(myNewElement);
  //   const beforeEl = document.getElementById("userCard").children[1];
  //   document.getElementById("userCard").insertBefore(myNewElement, beforeEl);
}
{
  //   const myObj = '{"name":"Skopje","lat":41.99}';
  //   const myObjParser = JSON.parse(myObj);
  //   console.log(myObjParser.name);
}

// // Workshop 5 — Practice

// const weather = {
//   latitude: 42.0,
//   longitude: 21.4375,
//   timezone: "Europe/Skopje",
//   current: {
//     time: "2026-11-17T09:00",
//     interval: 900,
//     temperature_2m: 7.4,
//     weather_code: 3,
//   },
//   daily_units: {
//     time: "iso8601",
//     weather_code: "wmo code",
//     temperature_2m_max: "°C",
//     temperature_2m_min: "°C",
//   },
//   daily: {
//     time: [
//       "2026-11-17",
//       "2026-11-18",
//       "2026-11-19",
//       "2026-11-20",
//       "2026-11-21",
//     ],
//     weather_code: [3, 61, 63, 2, 0],
//     temperature_2m_max: [11.2, 9.8, 8.1, 10.5, 12.9],
//     temperature_2m_min: [2.1, 4.0, 3.6, 1.2, -0.4],
//   },
// };
// // PRACTICE 1 — Find it in the JSON (5 min): open ../sample-weather.json and write the paths in comments:
// // a) the current weather code: //
// // b) the date of the third day: //
// // c) the minimum temperature of the last day: //

// console.log(weather.current.weather_code);
// console.log(weather.daily.time[2]);
// console.log(weather.daily.temperature_2m_min.at(-1));

// PRACTICE 2 — APIs in the browser (5 min)
// a) Open this address in a new tab:
//    https://api.open-meteo.com/v1/forecast?latitude=41.99&longitude=21.43&current=temperature_2m
// b) Change the latitude and longitude to Ohrid (41.12, 20.8). What changed in the answer?
// c) Add ,wind_speed_10m after temperature_2m. What new value appears?

// PRACTICE 3 — User card (10 min): use the fetch recipe.
// https://jsonplaceholder.typicode.com/users/1 answers with an object like:
//   { name, email, address: { city, street }, company: { name } }
// When #userButton is clicked, fetch it and show in #userCard (with textContent):
//   the name, the email, the city (address.city) and the company name.

// const userBtn = document.getElementById("userButton");
// const userCard = document.getElementById("userCard");

// async function loadUser() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//   const data = await response.json();
//   console.log(data);

//   userCard.textContent = `${data.name} - ${data.email} | ${data.address.city}`;
// }

// userBtn.addEventListener("click", loadUser);

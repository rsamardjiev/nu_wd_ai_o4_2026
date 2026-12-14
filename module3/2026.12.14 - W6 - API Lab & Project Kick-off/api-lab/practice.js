// API Lab — Workshop 6. Same recipe every time: 1) fetch the URL  2) read the JSON  3) show the data.
// For each station: open the URL in the browser first, find the path to the values, THEN write the code.

// STATION 1 — TVmaze (an ARRAY of results)
//   https://api.tvmaze.com/search/shows?q=bluey
//   → [ { score, show: { name, genres: [...], premiered, ... } }, ... ]
// Show the name and the genres of the first 5 results as <article> cards in #shows.

const showsContainer = document.getElementById("shows");

async function searchShows() {
  // takes value from input
  const query = document.getElementById("showInput").value.trim();

  // Trigger the promise to exact url
  // ?q=[value] - q is parameter
  const response = await fetch(
    `https://api.tvmaze.com/search/shows?q=${query}`,
  );

  // request json response
  const data = await response.json();

  // log data in console - just to see the data
  console.log(data);

  // clear shows container from prev article
  showsContainer.innerHTML = "";

  // loop over returned data and render <articles>
  for (let i = 0; i < data.length; i++) {
    const name = data[i].show.name; // find name in json
    const genres = data[i].show.genres; // find genres array in json
    const imgSrc = data[i].show.image.medium; // find image src in json

    // render <article> with real values
    showsContainer.innerHTML += `<article>
                                  <h3>${name}</h3>
                                  <p>${genres}</p>
                                  <img src="${imgSrc}" alt="${name}" />
                                </article>`;
  }
}
document.getElementById("showButton").addEventListener("click", searchShows);

// STATION 2 — REST Countries (also an ARRAY, with nested objects)
//   `https://api.restcountries.com/countries/v5?q=${query}`
//   → [ { name: { common, official }, capital: [...], population, region, ... } ]
// Show the common name, the capital and the population of the first result in #country.

const key = "rc_live_e94943f3753f40b9804d58e97be33d8b";
const countryContainer = document.getElementById("country");

async function searchCountry() {
  const query = document.getElementById("countryInput").value.trim();
  // TODO

  try {
    const response = await fetch(
      `https://api.restcountries.com/countries/v5?q=${query}`,
      {
        headers: { Authorization: `Bearer ${key}` },
      },
    );
    const data = await response.json();

    if (!response.ok) {
      countryContainer.innerHTML = `<h3 style="color:tomato">Ups an error happend: ${data.errors[0].message}</h3>`;
    } else {
      console.log(data);

      const item = data.data.objects[0];

      const name = item.names.common;
      const capital = item.capitals[0].name;
      const flag = item.flag.url_png;

      countryContainer.innerHTML = `<article>
                                  <h3>${name}</h3>
                                  <p>${capital}</p>
                                  <img src="${flag}" width="150"></img>
                                </article>`;
    }
  } catch (e) {
    console.log("err: ", e);
    countryContainer.innerHTML = `<h3 style="color:tomato">Ups an error happend: ${e.errors[0].message}</h3>`;
  }
}

document
  .getElementById("countryButton")
  .addEventListener("click", searchCountry);

// STATION 3 — Advice Slip (one OBJECT inside an object)
//   https://api.adviceslip.com/advice   → { slip: { id, advice } }
// Show the advice text in #advice.
async function loadAdvice() {
  // TODO
}
document.getElementById("adviceButton").addEventListener("click", loadAdvice);

// Finished? Add a "Loading…" message to each station, and an "Please type something" check for empty inputs.

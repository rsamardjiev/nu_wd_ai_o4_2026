// app.js — project starter (Workshop 6)
// 1. Put your API URL here (an API that needs NO key).
const API_URL = "https://api.tvmaze.com/shows";

const statusText = document.getElementById("status");
const cards = document.getElementById("cards");

// 2. Show items as cards — change the fields to match your API.
function showItems(items) {
  cards.innerHTML = "";
  for (const item of items) {
    const card = document.createElement("article");
    const heading = document.createElement("h3");
    heading.textContent = item.name;
    const details = document.createElement("p");
    details.textContent = item.genres.join(", ");
    card.append(heading, details);
    cards.append(card);
  }
}

// 3. Fetch the data (Workshop 5 pattern). In Workshop 7 you add response.ok, try…catch and SAMPLE_ITEMS.
async function loadItems() {
  statusText.textContent = "Loading…";
  const response = await fetch(API_URL);
  const data = await response.json();
  statusText.textContent = "";
  return data.slice(0, 20);
}

async function start() {
  const items = await loadItems();
  showItems(items);
}

start();

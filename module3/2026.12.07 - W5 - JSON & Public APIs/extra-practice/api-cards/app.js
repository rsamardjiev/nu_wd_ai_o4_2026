// Workshop 5 — show API data as cards (starter)
// Choose ONE API:
//   "https://jsonplaceholder.typicode.com/posts"  → objects with { id, title, body }
//   "https://api.tvmaze.com/shows"                → objects with { name, genres, premiered, … }
const API_URL = "https://jsonplaceholder.typicode.com/posts";

const statusText = document.getElementById("status");
const cards = document.getElementById("cards");

async function loadCards() {
  statusText.textContent = "Loading…";
  const response = await fetch(API_URL);
  const data = await response.json();
  console.log(data);   // look at the data first!

  // TODO 1: take the first 10 items (hint: data.slice(0, 10))
  // TODO 2: for each item, create an <article>, add 2–3 fields with textContent, append it to cards
  statusText.textContent = "";
}

loadCards();
